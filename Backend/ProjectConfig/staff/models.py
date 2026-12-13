from django.db import models
from django.conf import  settings

# Create your models here.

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
