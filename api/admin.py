from django.contrib import admin
from .models import Session, Message, Report

admin.site.register(Session)
admin.site.register(Message)
admin.site.register(Report)