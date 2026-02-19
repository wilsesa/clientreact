import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Alunos from "./pages/Alunos";
import NovoAluno from "./pages/NovoAluno";



const  AppRoutes = () => {
  return (
    <Router>
        <Routes>
            <Route path="/" Component={Login}></Route>
            <Route path="/alunos" Component={Alunos}></Route>
            <Route path="alunos/aluno/novo/:alunoId" Component={NovoAluno}></Route>
        </Routes>
    </Router>
  )
}

export default AppRoutes


























// const Routes =()=>{
//     return(        
//             <Router>
//                 <Routes>
//                     <Route path="/" exact component={Login}></Route>
//                     <Route pacth="/alunos" component={Alunos}></Route>
//                 </Routes>  
//         </Router>        
//     );
// }

// export default Routes;