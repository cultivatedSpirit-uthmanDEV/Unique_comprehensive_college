from django.db import models
from django.conf import settings

# Create your models here.


class StudentProfile(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="student_profile")
    admission_number = models.CharField(max_length=20, unique=True)

    def save(self, *args, **kwargs):
        if not self.id:
            super().save(*args, **kwargs)
        if not self.admission_number:
            self.admission_number = F"UNIQ{self.id:05d}"
            super().save(update_fields=["admission_number"])
