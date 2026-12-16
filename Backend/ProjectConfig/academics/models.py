from django.db import models

# Create your models here.


from django.db import models


class Department(models.TextChoices):
    GENERAL = "GENERAL", "General"
    SCIENCE = "SCIENCE", "Science"
    ARTS = "ARTS", "Arts"
    COMMERCIAL = "COMMERCIAL", "Commercial"


class Subject(models.Model):
    name = models.CharField(max_length=100, unique=True)
    code = models.CharField(max_length=20, unique=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name


class SchoolClass(models.Model):

    class Level(models.TextChoices):
        JSS = "JSS", "Junior Secondary"
        SSS = "SSS", "Senior Secondary"

    name = models.CharField(max_length=50)

    level = models.CharField(
        max_length=3,
        choices=Level.choices
    )

    department = models.CharField(
        max_length=20,
        choices=Department.choices
    )

    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name} - {self.get_department_display()}"




class AcademicSession(models.Model):
    name = models.CharField(max_length=9, unique=True)
    start_date = models.DateField()
    end_date = models.DateField()
    is_current = models.BooleanField(default=False)

    def __str__(self):
        return self.name


class Term(models.Model):
    class TermName(models.TextChoices):
        FIRST = "FIRST", "First Term"
        SECOND = "SECOND", "Second Term"
        THIRD = "THIRD", "Third Term"

    academic_session = models.ForeignKey(
        AcademicSession,
        on_delete=models.PROTECT,
        related_name="terms"
    )
    name = models.CharField(
        max_length=10,
        choices=TermName.choices
    )
    start_date = models.DateField()
    end_date = models.DateField()
    is_current = models.BooleanField(default=False)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["academic_session", "name"],
                name="unique_term_per_academic_session"
            )
        ]

    def __str__(self):
        return f"{self.get_name_display()} - {self.academic_session.name}"



class ClassSubject(models.Model):
    
    school_class = models.ForeignKey(
        SchoolClass,
        on_delete=models.PROTECT,
        related_name="class_subjects"
    )
    subject = models.ForeignKey(
        Subject,
        on_delete=models.PROTECT,
        related_name="class_assignments"
    )

    academic_session = models.ForeignKey(
        AcademicSession,
        on_delete=models.PROTECT,
        related_name="class_subjects"
    )

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=[
                    "school_class",
                    "subject",
                    "academic_session"
                ],
                name="unique_subject_per_class_session"
            )
        ]

    def __str__(self):
        return (
            f"{self.subject} - {self.school_class} - "
            f"{self.academic_session}"
        )


