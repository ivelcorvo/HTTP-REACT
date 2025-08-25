import { useState,useEffect } from "react";

export const useFetch = (url)=>{

    const [data,setData]           = useState(null);  // GARDA OS DADOS RECEBIDOS DA API
    const [config,setConfig]       = useState(null);  // GUARDA AS CONFIGURAÇÕES DE REQUISIÇÕES (HEADERS E BODY)
    const [method,setMethod]       = useState(null);
    const [callFetch,setCallFetch] = useState(false); // FORMAR UMA MUDANÇA DEPOIS DE UMPOST

    const [loading,setLoading]     = useState(false);
    const [error,setError]         = useState(null);
    const [idDelete,setIdDelete]   = useState(null);

    const httpConfig = (dat,meth)=>{
        if(meth === "POST"){
            setConfig({
                method:meth,
                header:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(dat)
            });
            setMethod(meth);
        }else if(meth === "DELETE"){
            setConfig({
                method:meth,
                header:{
                    "Content-Type":"applicaton/json"
                }
            });
            setMethod(meth);
            setIdDelete(dat);
        }
    };

    // ### RESGATANDO DADOS ###
    useEffect(()=>{
        const fetchData = async()=>{
            setLoading(true);
            try {
                const res = await fetch(url);
                const dat = await res.json() ;
                setData(dat);
            } catch (error) {
                setError("Houve algum erro ao carregar os dados!");

            }
            setLoading(false);
        };
        fetchData();
    },[url,callFetch]);

    // ### MANIPULAR DADOS PARA AS REQUESTS ###
    useEffect(()=>{
        const httpRequest = async()=>{
            if(method === "POST"){
                const res = await fetch(url,config);
                const dat = await res.json();
                // console.log(dat);

                setCallFetch(dat); // ISSO ALTERARÁ O callFetch, FAZENDO COM QUE CHAME NOVAMENTE O useEffect QUE CONSULTA OS DADOS (#1)
            }else if(method === "DELETE"){
                const urlIdDelete = `${url}/${idDelete}`;
                const res = await fetch(urlIdDelete,config);
                const dat = await res.json();

                setCallFetch(dat);
            }
        };
        httpRequest();
    },[config,method,url,idDelete]);


    return {data,httpConfig,loading,error};
};

