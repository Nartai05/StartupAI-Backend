from django.urls import path
from . import views

urlpatterns = [
    path("ping/", views.ping),
    path("session/", views.create_session),
    path("chat/", views.send_message),
    path("session/<int:session_id>/messages/", views.get_messages),
    path("report/", views.generate_report),
]