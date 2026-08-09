import { useEffect, useState } from 'react';

export function useFetchTimer( fetchFn, body, defaultValue, dependencies, onFinish, timer ) {

    const [isFetching, setIsFetching] = useState(false);
    const [error, setError] = useState();
    const [fetchedData, setFetchedData] = useState( defaultValue );

    useEffect(() => {
        
      const controller = new AbortController();
      const signal = controller.signal;
      const interval = setInterval(() => {
        async function fetchData() {
          setIsFetching(true);
          try {
            const data = await fetchFn( body, { signal } );
            setFetchedData(data);
            try{ onFinish(data) }catch(e){}
          } catch (error) {
            if ( !controller.signal.aborted ) {
              setError({ message: error.message || 'Failed to fetch data.' });
            }
          }
          
          setIsFetching(false);
        }
        
        fetchData();
      }, timer);
        
        return () => { 
          controller.abort()
          clearInterval(interval);
        };
      }, [fetchFn, body, ...dependencies]);

    return {
        isFetching,
        error,
        fetchedData,
        setFetchedData
    }

}