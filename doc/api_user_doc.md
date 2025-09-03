# REST API dokumentáció

## Végpontok

### Dolgozók végpont

|  Végpont  |  Metódus  |  Azonosítás  | CRUD |
|-|-|-|-|
| /api/employees[/id] |  GET  | nem | read |
| /api/employees |  POST  | igen | create |
| /api/employees/id |  PUT  | igen | update |
| /api/employees[/id] |  DELETE  | igen | delete |

A GET metódus esetén az érkező adatok:

```json
[
    {
        "id": 1,
        "name": "Valaki",
        "city": "Valahol",
        "salary": 0
    }
]
```

A POST metódus esetén küldendő:

```json
{
    "name": "Valaki",
    "city": "Valahol",
    "salary": 0
}
```

### Beosztások

|  Végpont  |  Metódus  |  Azonosítás  | CRUD |
|-|-|-|-|
| /api/ranks[/id] |  GET  | nem | Read |
| /api/ranks |  POST  | igen | Create |
| /api/ranks/id |  PUT  | igen | Update |
| /api/ranks[/id] |  DELETE  | igen | Delete |

### Projektek

|  Végpont  |  Metódus  |  Azonosítás  | CRUD |
|-|-|-|-|
| /api/projects | GET | nem  | Read |

### A dolgozók projektjei

|  Végpont  |  Metódus  |  Azonosítás  |  CRUD  |
|-|-|-|-|
| /api/emp_proj_relations | GET | nem | Read |
