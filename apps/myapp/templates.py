from typing import NamedTuple

from reactivated import template

@template
class MyTemplate(NamedTuple):
    name: str
    title: str
    age: int
    location: str

@template
class OurTemplate(NamedTuple):
    test: str