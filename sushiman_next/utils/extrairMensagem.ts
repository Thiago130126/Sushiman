type APIData = {
    erro?: unknown;
    message?: unknown;
    detail?: unknown;
}

export default function extrairMensagem(request_data: APIData | null){
    if(typeof request_data?.erro === "string"){
        return request_data.erro;
    }else if(typeof request_data?.message === "string"){
        return request_data.message;
    }else if(typeof request_data?.detail === "string"){
        return request_data.detail;
    }

    if(!request_data) return null;

    for (const valor of Object.values(request_data)){
        if (Array.isArray(valor) && typeof valor[0] === "string"){
            return valor[0];
        }
    }

    return null;
}