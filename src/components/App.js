import logo from '../logo.svg';
import './App.css';
import Header from './Header';
import Article  from './Article';

import Footer from './Footer'; 

function App() 
{
  return(
    <div className="App">
     <Header/>
     <Article title='Процедурное программирование на языке С++' content='Изучаем базовые конструкции языка'/>
     <Article title='Процедурное программирование на языке С++' content='Изучаем базовые конструкции языка'/>
    
     <Footer/>
    </div>
  );
}

export default App;
