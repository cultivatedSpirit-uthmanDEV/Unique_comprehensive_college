from django.contrib import admin

# Register your models here.


from django.contrib import admin
from academics.models import (
    Department,
    Subject,
    SchoolClass,
    AcademicSession,
    Term,
)


@admin.register(Department)
class DepartmentAdmin(admin.ModelAdmin):
    list_display = ("name", "code", "is_active")
    search_fields = ("name", "code")
    list_filter = ("is_active",)


@admin.register(Subject)
class SubjectAdmin(admin.ModelAdmin):
    list_display = ("name", "code", "is_active")
    search_fields = ("name", "code")
    list_filter = ("is_active",)


@admin.register(SchoolClass)
class SchoolClassAdmin(admin.ModelAdmin):
    list_display = ("name", "level", "department", "is_active")
    list_filter = ("level", "department", "is_active")
    search_fields = ("name",)


@admin.register(AcademicSession)
class AcademicSessionAdmin(admin.ModelAdmin):
    list_display = ("name", "start_date", "end_date", "is_current")
    list_filter = ("is_current",)


@admin.register(Term)
class TermAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "academic_session",
        "start_date",
        "end_date",
        "is_current",
    )
    list_filter = ("academic_session", "name", "is_current")

