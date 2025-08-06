
import React, { useEffect, useState } from 'react'
import { deleteHistory, getHistory } from '../Services/allApi'

function History() {
  const [his, setHis] = useState([])

  const getData = async () => {
    const res = await getHistory();
    setHis(res.data)
  }

  useEffect(() => {
    getData()
  }, []);

  const removeHistory = async (id) => {
    const res = await deleteHistory(id);
    console.log(res);
    getData();
  }

  return (
    <>
      <div className="p-5">
        <h2>Watch History</h2>
        <div className="table-responsive">
          {
            his.length > 0 ?
              <table className="table table-bordered table-hover border border-3">
                <thead>
                  <tr>
                    <th>Video ID</th>
                    <th>Caption</th>
                    <th>Video URL</th>
                    <th>Date and Time</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {
                    his.map((item) => (
                      <tr  key={item.id}>
                        <td>{item.videoId}</td>
                        <td>{item.caption}</td>
                        <td>{item.videoUrl}</td>
                        <td>{item.datetime}</td>
                        <td className="text-center">
                          <button onClick={() => removeHistory(item.id)} className="btn btn-light">
                            <i className="fa-solid fa-trash" style={{ color: "#ff0000", }} />
                          </button>
                        </td>
                      </tr>
                    ))
                  }

                </tbody>
              </table>
              :
              <h3 className='text-center'>No history found!!</h3>
          }

        </div>
      </div>
    </>
  )
}

export default History
