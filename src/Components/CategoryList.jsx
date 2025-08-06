
import React, { useEffect, useState } from 'react'
import { deleteCategory, getCategory, getSpecificCategory, updateCategory } from '../Services/allApi'
import { toast } from 'react-toastify';
import VideoCard from './VideoCard';

function CategoryList(addres) {

    const [category, setCategory] = useState([])

    const getData = async () => {
        const cat = await getCategory();
        setCategory(cat.data);
        // console.log(cat.data);
    }

    useEffect(() => {
        getData()
        handleDrop()
    }, [addres])

    const deleteCat = async (id) => {
        const res = await deleteCategory(id);
        console.log(res);
        if (res.status == 200) {
            toast.success("Category removed!!");
            getData();
        }
        else {
            toast.error("Something went wrong!!jddd")
        }
    }

    const DragOver = (ev) => {
        ev.preventDefault();
        // console.log("dragging over")
    }

    const handleDrop = async (ev, val) => {
        ev.preventDefault()
        // console.log("dropping")
        const catId = val;
        const data = JSON.parse(ev.dataTransfer.getData("video"));
        // console.log(data)
        const res = await getSpecificCategory(catId);
        const category = res.data;
        if (!category.catVideo) {
            category.catVideo = [];
        }
        category.catVideo.push(data);
        console.log(category)
        const resp = await updateCategory(catId, category)
        console.log(resp)
        if (resp.status == 200) {
            toast.success("Video added to Category")
        }
        else[
            toast.success("Video adding to Category Failed!!!")
        ]
    }

    return (
        <>
            <div className="w-100 border rounded mt-2 p-2">
                {
                    category.length > 0 ?
                        <>
                            {
                                category.map(i => (
                                    <div key={i.id} className="p-3 bg-light border shadow  mt-2 mb-5" onDragOver={(e) => { DragOver(e) }} onDrop={(e) => { handleDrop(e, i.id) }}>
                                        <div className='d-flex justify-content-between'>
                                            <h4>{i.CatName}</h4>
                                            <button onClick={() => deleteCat(i.id)} className='btn'>
                                                <i className="fa-solid fa-trash" style={{ color: "#ff0000", }} />
                                            </button>
                                        </div>

                                        <div>
                                            {
                                                Array.isArray(i.catVideo) && i.catVideo.length > 0 &&
                                                <div className='p-4 m-3'>
                                                    {
                                                        i.catVideo.map((vid, index) => (
                                                            <div className='mb-3'><VideoCard key={vid.id || index} video={vid} cat={true} /></div>
                                                        ))
                                                    }
                                                </div>
                                            }

                                        </div>
                                    </div>
                                ))
                            }
                        </>
                        :
                        <h2>No categories found</h2>
                }

            </div>
        </>
    )
}

export default CategoryList
