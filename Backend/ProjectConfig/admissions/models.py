from django.db import models
from django.conf import  settings
import uuid

# Create your models here.


class RegistrationStatus(models.TextChoices):
    DRAFT = "DRAFT", "Draft"
    SUBMITTED = "SUBMITTED", "Submitted"
    UNDER_REVIEW = "UNDER_REVIEW", "Under Review"
    APPROVED = "APPROVED", "Approved"
    REJECTED = "REJECTED", "Rejected"

class Gender(models.TextChoices):
    MALE = "MALE", "male"
    FEMALE = "FEMALE", "female"



class StudentRegistration(models.Model):

    # Registration tracking
    registration_reference = models.UUIDField(
        default=uuid.uuid4,
        unique=True,
        editable=False
    )

     # Biodata
    first_name = models.CharField(max_length=100)
    middle_name = models.CharField(max_length=100, blank=True)
    surname = models.CharField(max_length=100)
    email = models.EmailField(max_length=100)
    date_of_birth = models.DateField()
    gender = models.CharField(
        max_length=10,
        choices=Gender.choices
    )
    

    phone_number = models.CharField(max_length=20)
    residential_address = models.TextField()
    state_of_origin = models.CharField(max_length=100)
    local_government_area = models.CharField(max_length=100)
    nationality = models.CharField(max_length=100, default="Nigerian")

     # Parent / Guardian information
    guardian_name = models.CharField(max_length=200)
    guardian_relationship = models.CharField(max_length=50)
    guardian_phone = models.CharField(max_length=20)
    guardian_email = models.EmailField(blank=True)
    guardian_address = models.TextField()

    # Registration submission and approval
    
    submitted_at = models.DateTimeField(null=True, blank=True)

    reviewed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="reviewed_registrations"
    )

    reviewed_at = models.DateTimeField(null=True, blank=True)
    rejection_reason = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    # Scholastic information

    previous_school_name = models.CharField(
        max_length=200
    )

    previous_school_address = models.TextField()

    previous_school_start_year = models.PositiveIntegerField()

    previous_school_end_year = models.PositiveIntegerField()

    last_class_attended = models.CharField(
        max_length=100
    )
    upload = models.FileField()

    def __str__(self):
        return f"{self.surname} - {self.registration_reference}"


    status = models.CharField(
            max_length=20,
            choices=RegistrationStatus.choices,
            default=RegistrationStatus.DRAFT
        )


    