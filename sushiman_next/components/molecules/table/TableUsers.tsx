import { SquarePen } from 'lucide-react';
import FalhaRequisicao from "@/components/atoms/FalhaRequisicao";
import LoaderSection from "@/components/molecules/LoaderSection";
import { User } from '@/types/user';
import { CircleCheck, CircleX, ShieldCheck, ShieldOff } from "lucide-react";

interface TableUsersProps{
    lista_usuarios: User[];
    erro: boolean;
    carregando: boolean;
    onEditar: (usuario: User) => void;
    onToggleActive: (usuario: User) => void;
    onToggleStaff: (usuario: User) => void;
}

export default function TableUsers({ lista_usuarios, erro, carregando, onEditar, onToggleActive, onToggleStaff }: TableUsersProps){
    const vazio = "px-4 py-10 text-center text-branco-fontes/50 italic";
    const linha = "border-t border-salmao/10 transition-colors duration-150 hover:bg-salmao/5";
    const td = "px-4 py-3 text-branco-fontes whitespace-nowrap text-center";
    const tdId = "px-4 py-3 text-branco-fontes/50 font-mono w-16";
    const tabela = "w-full min-w-[870px] text-left text-sm sm:text-base"; // min-w-[760px]
    const cabecalho = "bg-salmao/10 text-salmao uppercase text-xs tracking-wider";
    const th = "px-4 py-3 font-semibold text-center";

    const botao_icone = "inline-flex items-center justify-center rounded-md p-1.5 transition-colors duration-200 hover:bg-salmao/10 cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-salmao";
    const positivo = "text-green-400";
    const negativo = "text-branco-fontes/30";
    const editar = "text-branco-fontes/60 hover:text-salmao";
    const td_centro = "px-4 py-3 text-center";

    let conteudo;

    if(erro){
        conteudo = (
            <tr>
                <td colSpan={7} className={vazio}>
                    <FalhaRequisicao/>
                </td>
            </tr>
        );
    }else if (carregando){
        conteudo = (
            <tr>
                <td colSpan={7}>
                    <LoaderSection/>
                </td>
            </tr>
        );
    }else if (lista_usuarios.length === 0){
        conteudo = (
            <tr>
                <td colSpan={7} className={vazio}>
                    Ainda não há usuários cadastrados
                </td>
            </tr>
        );
    }else{
        conteudo = (
            lista_usuarios.map((usuario) => (
                <tr key={usuario.id} className={linha}>
                    <td className={tdId}>{usuario.id}</td>
                    <td className={td}>{usuario.first_name}</td>
                    <td className={td}>{usuario.last_name}</td>
                    <td className={td}>{usuario.email}</td>
                    <td className={td}>
                        <button className={botao_icone} aria-label={usuario.is_active ? "Desativar usuário" : "Ativar usuário"} onClick={() => onToggleActive(usuario)}>
                            {usuario.is_active
                                ? <CircleCheck size={20} className={positivo} />
                                : <CircleX size={20} className={negativo} />}
                        </button>
                    </td>
                    <td className={td}>
                        <button className={botao_icone} aria-label={usuario.is_staff ? "Remover admin" : "Tornar admin"} onClick={() => onToggleStaff(usuario)}>
                            {usuario.is_staff
                                ? <ShieldCheck size={20} className={positivo} />
                                : <ShieldOff size={20} className={negativo} />}
                        </button>
                    </td>
                    <td className={td_centro}>
                        <button className={`${botao_icone} ${editar}`} aria-label="Editar usuário" onClick={() => onEditar(usuario)}>
                            <SquarePen size={18}/>
                        </button>
                    </td>
                </tr>
            ))
        );
    }

    return(
        <table className={tabela}>
            <thead className={cabecalho}>
                <tr>
                    <th className={th}>Id</th>
                    <th className={th}>Nome</th>
                    <th className={th}>Sobrenome</th>
                    <th className={th}>Email</th>
                    <th className={th}>Ativo</th>
                    <th className={th}>Admin</th>
                    <th className={th}>Editar</th>
                </tr>
            </thead>
            <tbody>
                {conteudo}
            </tbody>
        </table>
    );
}