// OBS: LEMBRAR DE RODAR O SERVER E OPROJETO EM TERMINAIS DIFERENTES | npm rum server | npm start | (em duvida ver o curso da udemy)

import './App.css';

// #### HOOKS ####
  import { useState, useEffect } from 'react';

// #### CUSTOM HOOKS ####
  import { useFetch } from './hooks/useFetch';


// #### COMPONENTS ####


const url = "http://localhost:3000/products";

function App() {

  const classInput = "block px-3 py-1 bg-white text-gray-700 shadow-sm rounded-xl w-full mb-2";

  const [products,setProducts] = useState([]);
  const [name,setName]         = useState("");
  const [price,setPrice]       = useState("");

  // ###  RESGATANDO DADOS ###
    const {data:dataProducts, httpConfig, loading, error} = useFetch(url);

    useEffect(()=>{
      if(dataProducts){
        setProducts(dataProducts);
      }
    },[dataProducts]);
    // console.log("products",products);

  // ### ADICIONAR DADOS ###
    const handleSubmit = async(e)=>{
      e.preventDefault();

      if(!name || !price){
        alert("Nome e preço devem ser preenchidos!");
        return;
      } 

      // DADOS QUE SERÃO ADICINADOS
      const dado = {
        name,
        price,
      }
      // console.log(dado);

      httpConfig(dado,"POST");

      setName("");
      setPrice("");
    };

  // ### REMOVER DADOS ###
    const handleRemoverProducts = (id)=>{
      httpConfig(id,"DELETE");
    };

  return (
    <div className='flex flex-col h-screen p-0 m-0 bg-blue-200'>
      <main className="flex-grow px-3 py-20">
        <div className='bg-gray-100 max-w-300 mx-auto p-3 rounded-xl mb-5'>
          {loading && <p>Carregando ... </p>}
          {error && <p>{error}</p>}
          {(!loading&&products) && products.map((product)=>(
            <div key={product.id} className='bg-gray-50 p-1 mb-2 flex flex-col md:flex-row justify-between rounded-sm shadow-sm hover:shadow-blue-600'>
              <div className='ps-0 md:ps-3 flex items-center justify-center md:justify-start'>{product.name} - R$ {product.price}</div>
              <div className='mt-3 md:mt-0 flex items-center justify-center md:justify-end'>
                <button onClick={()=>{handleRemoverProducts(product.id)}} className='bg-gray-300 hover:bg-gray-400 px-3 py-1 rounded-xl shadow-sm hover:cursor-pointer'>Remover</button>
              </div>
            </div>
          ))} 
        </div>
        <div className='bg-gray-100  max-w-300 mx-auto p-3 rounded-xl flex flex-col'>
          <form onSubmit={handleSubmit}>
            <div>
                <input 
                type="text"
                name="name"  
                value={name}
                onChange={(e)=>{setName(e.target.value)}}
                placeholder='Nome produto'
                className={classInput}
              />
              <input 
                type="text"
                name="price"  
                value={price}
                onChange={(e)=>{setPrice(e.target.value)}}
                placeholder='Valor produto'
                className={classInput}
              />
            </div>
            <div className='flex justify-end'>
              <button className='bg-blue-200 hover:bg-blue-300 px-4 py-1 text-black rounded-xl shadow-sm  hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed' disabled={loading}>{loading?"Atualizando...":"Adicionar"}</button>
            </div>
          </form>
        </div>      
      </main>
    </div>
  );
}

export default App;
