
import { base_url } from "./base_url";
import commonApi from "./CommonApi";

// All videos
// ==========

export const addVideo = async(data) => {
    return await commonApi('POST',`${base_url}/allVideo`,data)
}

export const getVideos = async() => {
    return await commonApi('GET',`${base_url}/allVideo`,'')
}

export const deleteVideos = async(id) => {
    return await commonApi('DELETE',`${base_url}/allVideo/${id}`,{})
}

// Category
// ========

export const addCategory = async(data) => {
    return await commonApi('POST',`${base_url}/category`,data)
}

export const getCategory = async() => {
    return await commonApi('GET',`${base_url}/category`,'')
}

export const deleteCategory = async(id) => {
    return await commonApi('DELETE',`${base_url}/category/${id}`,{})
}

export const getSpecificCategory = async(id) => {
    return await commonApi('GET',`${base_url}/category/${id}`,'')
}

export const updateCategory = async(id,data) => {
    return await commonApi('PUT',`${base_url}/category/${id}`,data)
}

// History
// ========

export const addHistory = async(data) => {
    return await commonApi('POST',`${base_url}/history`,data)
}

export const getHistory = async() => {
    return await commonApi('GET',`${base_url}/history`,'')
}

export const deleteHistory = async(id) => {
    return await commonApi('DELETE',`${base_url}/history/${id}`,{})
}