import React, { useState } from "react";
import './styles.css'
import logoImage from '../../assets/login.jpg'
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import api from '../../services/api'

export default function Login(){

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    const navigate = useNavigate();

    async function login(event){
        event.preventDefault();

        const data = {
            email, password
        };

        try{

            const response = await api.post('api/account/loginuser',data);

            localStorage.setItem('email',email);
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('expiration', response.data.expiration);

            navigate('/alunos');

        }catch(error){
            Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Algo deu errado!",            
            });
            //alert('O login falhou ' + error)
        }
    }


    return(
        <div className="login-container">
            <section className="form">
                <img src={logoImage} alt="Login" id="img1" />
                <form onSubmit={login}>
                    <h1>Cadastro de Alunos</h1>
                        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
                        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
                        <button className="button" type="submit">Login</button>
                </form>
            </section>
        </div>
    )
}


//NÃO APAGAR UTILIZAR ESSE USUARIO PARA LOGAR
//usurio: teste@gmail.com
//senha:  Teste#2026