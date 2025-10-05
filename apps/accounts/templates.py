from reactivated import template
from typing import NamedTuple
from . import forms

@template
class AccountRegisterTemplate(NamedTuple):
    form: forms.RegisterForm