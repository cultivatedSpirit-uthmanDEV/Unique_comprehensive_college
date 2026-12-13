from django.db import models
from django.conf import settings
from admissions.models import StudentRegistration
import uuid

# Create your models here.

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