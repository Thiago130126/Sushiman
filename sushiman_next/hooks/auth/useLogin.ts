import { useState } from "react";

export default function useLoginState(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);

    return { email, password, mostrarSenha, setEmail, setPassword, setMostrarSenha }
}