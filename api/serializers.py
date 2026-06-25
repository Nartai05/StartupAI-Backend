from rest_framework import serializers
from .models import Session, Message, Report


class SessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Session
        fields = "__all__"


class MessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Message
        fields = "__all__"


class ReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = Report
        fields = "__all__"
    
    
class ChatSerializer(serializers.Serializer):
    session_id = serializers.IntegerField()
    content = serializers.CharField()