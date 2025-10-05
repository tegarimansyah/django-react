from django.http import HttpRequest, HttpResponse
from . import templates, forms

def register(request: HttpRequest,) -> HttpResponse:
    if request.method == 'POST':
        form = forms.RegisterForm(request.POST)

        if form.is_valid():
            form.save()
            print(form.cleaned_data)
        else:
            print('submitted form not valid')
            print(form.errors)
    else:
        print("New form created")
        form = forms.RegisterForm()

    return templates.AccountRegisterTemplate(form=form).render(request)