from django.db import models
from django.contrib.auth.models import AbstractUser, UserManager
from django.conf import  settings
import uuid

# Create your models here.

from django.db import models
from django.contrib.auth.models import AbstractUser, UserManager


class CustomUserManager(UserManager):
    def create_user(self, username, email=None, password=None, **extra_fields):
        if not extra_fields.get("role"):
            raise ValueError("A user role is required.")

        return super().create_user(
            username=username,
            email=email,
            password=password,
            **extra_fields
        )

    def create_superuser(self, username, email=None, password=None, **extra_fields):
        extra_fields.setdefault("role", "PROPRIETRESS")
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)

        if extra_fields.get("is_staff") is not True:
            raise ValueError("Superuser must have is_staff=True.")

        if extra_fields.get("is_superuser") is not True:
            raise ValueError("Superuser must have is_superuser=True.")

        return super().create_superuser(
            username=username,
            email=email,
            password=password,
            **extra_fields
        )


class User(AbstractUser):

    class Role(models.TextChoices):
        PROPRIETRESS = "PROPRIETRESS", "Proprietress"
        STAFF = "STAFF", "Staff"
        STUDENT = "STUDENT", "Student"

    role = models.CharField(
        max_length=20,
        choices=Role.choices
    )

    objects = CustomUserManager()

    def __str__(self):
        return f"{self.username} ({self.role})"

class PropietressProfile(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name= "proprietress_profile")
    phone_number = models.CharField(max_length=20)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return F"Proprietress: {self.user.username}"



class StaffProfile(models.Model):

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="staff_profile"
    )

    staff_id = models.CharField(
        max_length=30,
        unique=True
    )

    phone_number = models.CharField(max_length=20)

    designation = models.CharField(max_length=100)

    date_employed = models.DateField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.staff_id} - {self.user.get_full_name()}"



class RegistrationStatus(models.TextChoices):
    DRAFT = "DRAFT", "Draft"
    SUBMITTED = "SUBMITTED", "Submitted"
    UNDER_REVIEW = "UNDER_REVIEW", "Under Review"
    APPROVED = "APPROVED", "Approved"
    REJECTED = "REJECTED", "Rejected"

class Gender(models.Model):
    MALE = "MALE", "male"
    FEMALE = "FEMALE" "female"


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

    def __str__(self):
        return f"{self.surname} - {self.registration_reference}"


    status = models.CharField(
            max_length=20,
            choices=RegistrationStatus.choices,
            default=RegistrationStatus.DRAFT
        )
class PaymentMethod(models.TextChoices):
    ONLINE = "ONLINE", "online"
    BANK_TRANSFER = "BANK_TRANSFER" , "bank_transfer"

class PaymentStatus(models.TextChoices):
    PENDING = "PENDING", "pending"
    AWAITING_VERIFICATION = "AWAITING_VERIFICATION", "Awaiting Verification"
    SUCCESSFUL = "SUCCESSFUL", "Successful"
    FAILED = "FAILED", "Failed"
    REJECTED = "REJECTED", "Rejected"
    CANCELLED = "CANCELLED", "Cancelled"

class RegistrationPayment(models.Model):
    registration = models.ForeignKey(StudentRegistration, on_delete=models.PROTECT, related_name="payments")
    payment_reference = models.UUIDField(
        default=uuid.uuid4,
        unique=True, editable=False
    )
    amount = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    payment_method = models.CharField(
        max_length=20,
        choices=PaymentMethod.choices
    )

    status = models.CharField(
        max_length=30,
        choices=PaymentStatus.choices,
        default=PaymentStatus.PENDING
    )
    # Bank transfer evidence

    payment_proof = models.FileField(
        upload_to="registration_payments/",
        blank=True,
        null=True
    )

     # Online gateway reference
    gateway_reference = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    verified_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="verified_registration_payments"
    )

    verified_at = models.DateTimeField(
        null=True,
        blank=True
    )

    rejection_reason = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return str(self.payment_reference)


class RegistrationFee(models.Model):
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Registration Fee - ₦{self.amount:,.2f}"
    

class StudentProfile(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="student_profile")
    admission_number = models.CharField(max_length=20, unique=True)

    def save(self, *args, **kwargs):
        if not self.id:
            super().save(*args, **kwargs)
        if not self.admission_number:
            self.admission_number = F"UNIQ{self.id:05d}"
            super().save(update_fields=["admission_number"])

    





