import React from "react";
import './styles.css'
import logoCadastro from '../../assets/cadastro1.png';
import { Link, useNavigate } from "react-router-dom";
import { FiEdit, FiUserX, FiXCircle } from "react-icons/fi";
import { useEffect, useState } from 'react';
import api from '../../services/api'
import Swal from "sweetalert2";

export default function Alunos(){

    //Filtrar dados
    const [searchInput, setSearchInput] = useState('');
    const [filtro, setFiltro] = useState([]);

    const[alunos, setAlunos] = useState([]);    

    const navigate = useNavigate();

    const email = localStorage.getItem('email');
    const token = localStorage.getItem('token');

    const authorization = {
        headers : {
            Authorization : `Bearer ${token}`
        }
    }

    const searchAlunos = (searchValue) => {
        setSearchInput(searchValue);
        if(searchInput !== '') {
            const dadosFiltrados = alunos.filter((item) => {
                return Object.values(item).join('').toLowerCase()
                    .includes(searchInput.toLowerCase())
            });
            setFiltro(dadosFiltrados);
        }
        else{
            setFiltro(alunos);
        }
    }



    useEffect(() => {
    api.get('api/alunos', authorization)
        .then(response => {
            setAlunos(response.data);
        })
        .catch(error => {
            console.error(error);
        });
        }, [token]); 

        async function logout(){
            try{
                localStorage.clear();                
                navigate('/');
            }catch(error){
                Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Algo deu errado!",                
                });
            }
        }

        async function editAluno(id){
            try{                
                navigate(`/alunos/aluno/novo/${id}`)
            }catch{
                Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Não foi possível aditar o aluno!",                
                });
            }
        }

        async function deleteAluno(id){
            try{
                if(window.confirm('Deseja deletar o aluno de id = ' + id +' ? '))
                {
                    await api.delete(`api/alunos/${id}`, authorization);
                    setAlunos(alunos.filter(aluno => aluno.id !== id));
                }
            }catch{
                Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Não foi possível excluir o aluno!",                
                });
            }
        }

    return(
        <div className="aluno-container">            
            <header>
                <img src={logoCadastro} alt="Cadastro" />
                <span>Bem-Vindo, <strong>{email}</strong>!</span>
                <Link className="button" to="aluno/novo/0">Novo Aluno</Link>
                <button onClick={logout} type="button"><FiXCircle size={35} color="#17202a"></FiXCircle></button>
            </header>
            <form>
                <input type="text"                 
                placeholder="Filtrar por nome..." 
                onChange={(e) => searchAlunos(e.target.value)} />
                
            </form>
            <h1>Relação de Alunos</h1>
            {searchInput.length > 1 ? (
               <ul>
                {filtro.map(aluno=>(
                    <li key={aluno.id}>                       
                        <b>Nome:</b>{aluno.nome}<br></br>
                        <b>Email:</b>{aluno.email}<br></br>
                        <b>Idade:</b>{aluno.idade}<br></br>                                
                    <button onClick={()=>editAluno(aluno.id)} type="button"><FiEdit size={25} color="#17202a"></FiEdit></button>                    
                    <button type="button" onClick={()=>deleteAluno(aluno.id)}><FiUserX size={25} color="#17202a"></FiUserX></button>
                    </li>
                ))}
            </ul> 

            ) : (
            <ul>
                {alunos.map(aluno=>(
                    <li key={aluno.id}>                       
                        <b>Nome:</b>{aluno.nome}<br></br>
                        <b>Email:</b>{aluno.email}<br></br>
                        <b>Idade:</b>{aluno.idade}<br></br>                                
                    <button onClick={()=>editAluno(aluno.id)} type="button"><FiEdit size={25} color="#17202a"></FiEdit></button>                    
                    <button type="button" onClick={()=>deleteAluno(aluno.id)} ><FiUserX size={25} color="#17202a"></FiUserX></button>
                    </li>
                ))}
            </ul>
            )}
        </div>                    
    );
}


//NÃO APAGAR UTILIZAR ESSE USUARIO PARA LOGAR
//usurio: teste@gmail.com
//senha:  Teste#2026