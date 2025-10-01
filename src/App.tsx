import React, { useState } from 'react'
import data from "./data.json"

type DataItem = {
  train_name: string,
  delay_minutes: number
}



const App = () => {

  const [train, setTrain] = useState<string>("")

  //   useEffect(() => {
  //     fetch("/data.json")
  //      .then((res)=>res.json())
  //      .then((json)=>setData(json))
  //  console.log(data);

  // }, [])

  const filterItem = data.filter((item) =>

    item.train_name.toLowerCase().includes(train.toLowerCase())

  );

  return (
    <div>
      <div className="m-3">
        <table className="table-auto text-left border-2">
          <thead className="border-2">
            <tr>
              <th className="p-4 border">Train Name</th>
              <th className="p-4 border">Delay Minutes</th>
            </tr>
          </thead>
          {
            data.map((item: DataItem, index) => (
              <tbody key={index}>
                <tr className="border">
                  <td className="p-4 border">{item.train_name}</td>
                  <td className="p-4 border">{item.delay_minutes}min</td>
                </tr>
              </tbody>
            ))
          }
        </table>
      </div>
      <div className='grid grid-cols-2 mt-12'>
        <div className="ml-6">
          <h1 className='font-bold'>Search Train</h1>
          <input className="border p-2 rounded-lg" type="text" value={train} onChange={(e) => setTrain(e.target.value)} placeholder="search..." />
          <table className="table-auto text-left border-2 mt-6">
            <thead className="border-2">
              <tr>
                <th className="p-4 border">Train Name</th>
                <th className="p-4 border">Delay Minutes</th>
              </tr>
            </thead>
            {
              filterItem.length > 0 ? (
                filterItem.map((item, index) => (

                  <tbody key={index}>
                    <tr className="border">
                      <td className="p-4 border">{item.train_name}</td>
                      <td className="p-4 border">{item.delay_minutes}min</td>
                    </tr>
                  </tbody>
                ))

              ) : (
                <h1 className='font-bold my-4'>No Train Are Found...?</h1>
              )
            }
          </table>
        </div>

        <div className='ml-6'>
          <h1 className='font-bold'>Search Train</h1>
          <input className="border p-2 rounded-lg" type="text" value={train} onChange={(e) => setTrain(e.target.value)} placeholder="search..." />

          {
            train.trim() !== "" && (

              <div className="mt-6">
                <table className="table-auto text-left border-2">
                  <thead className="border-2">
                    <tr>
                      <th className="p-4 border">Train Name</th>
                      <th className="p-4 border">Delay Minutes</th>
                    </tr>
                  </thead>
                  {
                    filterItem.length > 0 ? (
                      filterItem.map((item, index) => (

                        <tbody key={index}>
                          <tr className="border">
                            <td className="p-4 border">{item.train_name}</td>
                            <td className="p-4 border">{item.delay_minutes}min</td>
                          </tr>
                        </tbody>
                      ))

                    ) : (
                      <h1 className='font-bold my-4'>No Train Are Found...?</h1>
                    )
                  }
                </table>
              </div>
            )}
        </div>
      </div>
    </div>
  )
}

export default App