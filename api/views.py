import os
import json
from rest_framework.decorators import api_view
from rest_framework.response import Response
from groq import Groq  # Импортируем официальный клиент Groq
from .models import Session, Message, Report
from .serializers import SessionSerializer, MessageSerializer, ChatSerializer

# Инициализируем клиент ИИ (он автоматически подтянет GROQ_API_KEY из .env)
groq_client = Groq(api_key=os.getenv("GROQ_API_KEY"))

@api_view(["GET"])
def ping(request):
    return Response({
        "success": True, 
        "message": "pong"
    })

@api_view(["POST"])
def create_session(request):
    session = Session.objects.create()
    serializer = SessionSerializer(session)
    return Response({
        "success": True, 
        "data": serializer.data
    })

@api_view(["POST"])
def send_message(request):
    serializer = ChatSerializer(data=request.data)
    
    if not serializer.is_valid():
        return Response({
            "success": False, 
            "errors": serializer.errors
        }, status=400)

    session_id = serializer.validated_data["session_id"]
    
    if not Session.objects.filter(id=session_id).exists():
        return Response({
            "success": False, 
            "error": f"Session with id {session_id} not found"
        }, status=404)

    message = Message.objects.create(
        session_id=session_id,
        role="user",
        content=serializer.validated_data["content"]
    )
    return Response({
        "success": True, 
        "message": "Message saved", 
        "id": message.id
    })

@api_view(["GET"])
def get_messages(request, session_id):
    if not Session.objects.filter(id=session_id).exists():
        return Response({
            "success": False, 
            "error": f"Session with id {session_id} not found"
        }, status=404)

    messages = Message.objects.filter(session_id=session_id).order_by("created_at")
    serializer = MessageSerializer(messages, many=True)
    return Response({
        "success": True, 
        "data": serializer.data
    })

@api_view(["POST"])
def generate_report(request):
    session_id = request.data.get("session_id")

    if not session_id:
        return Response({
            "success": False, 
            "error": "session_id is required"
        }, status=400)

    if not Session.objects.filter(id=session_id).exists():
        return Response({
            "success": False, 
            "error": f"Session with id {session_id} not found"
        }, status=404)

    # 1. Загружаем историю переписки для этой сессии
    history = Message.objects.filter(session_id=session_id).order_by("created_at")
    
    if not history.exists():
        return Response({
            "success": False, 
            "error": "История сообщений пуста. Добавьте хотя бы одно сообщение перед генерацией отчета."
        }, status=400)

    # 2. Собираем диалог в текст для ИИ
    dialogue_context = ""
    for msg in history:
        dialogue_context += f"{msg.role}: {msg.content}\n"

    # 3. Инструкция (системный промпт), чтобы модель вернула чистый JSON
    system_prompt = (
        "Ты — опытный бизнес-аналитик и трекер стартапов. "
        "Проанализируй диалог пользователя и составь краткий структурированный стартап-отчёт. "
        "Ты ДОЛЖЕН ответить СТРОГО в формате JSON со следующими ключами: "
        "\"project_name\" (название проекта), \"summary\" (краткая суть стартапа), "
        "\"market\" (целевой рынок/сегмент), \"budget\" (оценка бюджета или финансов). "
        "Не пиши никакого лишнего текста до или после JSON. Только валидный JSON объект."
    )

    try:
        # 4. Запрос к Groq API (модель llama3-70b-8192 — бесплатная и мощная)
        chat_completion = groq_client.chat.completions.create(
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": f"Вот история диалога:\n{dialogue_context}"}
            ],
            model="llama-3.3-70b-versatile",
            temperature=0.2,  # Низкая креативность для точного удержания формата
            response_format={"type": "json_object"}  # Аппаратное требование JSON формата
        )

        # 5. Парсим ответ от ИИ в Python-словарь
        ai_response_raw = chat_completion.choices[0].message.content
        report_data = json.loads(ai_response_raw)

        # 6. Сохраняем результат в базу данных PostgreSQL
        report, created = Report.objects.update_or_create(
            session_id=session_id,
            defaults={
                "content": report_data
            }
        )

        return Response({
            "success": True, 
            "data": report.content
        })

    except Exception as e:
        return Response({
            "success": False, 
            "error": f"Ошибка генерации через ИИ: {str(e)}"
        }, status=500)