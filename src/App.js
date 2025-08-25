// OBS: LEMBRAR DE RODAR O SERVER E OPROJETO EM TERMINAIS DIFERENTES | npm rum server | npm start | (em duvida ver o curso da udemy)

import './App.css';

// #### HOOKS ####
  import { useState, useEffect } from 'react';

// #### CUSTOM HOOKS ####
  import { useFetch } from './hooks/useFetch';


// #### COMPONENTS ####


const url = "http://localhost:3000/products";

function App() {

  const [products,setProducts] = useState([]);
  const [name,setName]         = useState("");
  const [price,setPrice]       = useState("");

  // ############################
  // ### 1 | RESGATANDO DADOS ###
  // ############################

    const {data:dataProducts, httpConfig, loading, error} = useFetch(url);

    useEffect(()=>{
      if(dataProducts){
        setProducts(dataProducts);
      }
    },[dataProducts]);
    // console.log("products",products);

  // ###########################
  // ### 2 | ADICIONAR DADOS ###
  // ###########################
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

  // #########################
  // ### 3 | REMOVER DADOS ###
  // #########################
    const handleRemoverProducts = (id)=>{
      httpConfig(id,"DELETE");
    };

  return (
    <div className="App text-white">
      <div className='container bg-gray-700 p-10 mx-auto mt-10 rounded-xl shadow-md'>
        <h1 className='font-bold text-2xl text-center'>LISTA DE PRODUTOS</h1>

          <div className='bg-gray-800 p-10 rounded-xl mb-5'>
            {loading && <p>Carregando ... </p>}
            {error && <p>{error}</p>}
            {(!loading && products) && products.map((product)=>(
              <div key={product.id} className='bg-gray-700 p-3 mb-3 text-center flex justify-between rounded-sm shadow-sm hover:shadow-orange-100'>
                <div className='flex items-center'>{product.name} - R$ {product.price}</div>
                <button onClick={()=>{handleRemoverProducts(product.id)}} className='bg-gray-400 px-4 py-2 rounded-xl hover:bg-gray-500 hover:cursor-pointer'>Remover</button>
              </div>
            ))} 
          </div>
          <div className='bg-gray-800 p-10 rounded-xl flex flex-col'>
            <form onSubmit={handleSubmit}>
              <div>
                  <input 
                  type="text"
                  name="name"  
                  value={name}
                  onChange={(e)=>{setName(e.target.value)}}
                  placeholder='Nome produto'
                  className="block px-3 py-1 bg-black text-white rounded-xl w-full mb-2"
                />
                <input 
                  type="text"
                  name="price"  
                  value={price}
                  onChange={(e)=>{setPrice(e.target.value)}}
                  placeholder='Valor produto'
                  className='block px-3 py-1 bg-black text-white rounded-xl w-full mb-2'
                />
              </div>
              <div className='flex justify-end'>
                <button className='bg-blue-900 px-4 py-1 text-white rounded-xl hover:bg-blue-950 hover:cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed' disabled={loading}>{loading?"Atualizando...":"Salvar"}</button>
              </div>
            </form>
          </div>

      </div>
    </div>
    //   <div className="App text-white">
    //   <div className='container bg-gray-700 p-10 mx-auto mt-10 rounded-xl shadow-md'>
    //     <h1 className='font-bold text-2xl text-center'>LISTA DE PRODUTOS</h1>

    //       <div className='bg-gray-800 p-10 rounded-xl mb-5'>
           
    //       </div>
    //       <div className='bg-gray-800 p-10 rounded-xl flex flex-col'>
    //         <form >
    //           <div>
    //               <input 
    //               type="text"
    //               name="name"  
    //               placeholder='Nome produto'
    //               className="block px-3 py-1 bg-black text-white rounded-xl w-full mb-2"
    //             />
    //             <input 
    //               type="text"
    //               name="price"  
    //               placeholder='Valor produto'
    //               className='block px-3 py-1 bg-black text-white rounded-xl w-full mb-2'
    //             />
    //           </div>
    //           <div className='flex justify-end'>

    //           </div>
    //         </form>
    //       </div>

    //   </div>
    // </div>
  );
}

export default App;
