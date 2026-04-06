from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"mensagem": "API do portfólio funcionando!"}

@app.get("/perfil")
def perfil():
    return {
        "nome": "Angelo Versari",
        "descricao": "Desenvolvedor",
        "formacao": "Engenheiro da Computação",
        "instituicao": "FASTECH",
        "experiencia": "Aulas de teclado e programação",
        "projetos": [
            "Sistema de elevadores em Python",
            "API com FastAPI",
            "Página de portfólio"
        ]
    }