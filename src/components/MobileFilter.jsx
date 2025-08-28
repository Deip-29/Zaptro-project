import React from 'react'
import { FaFilter } from 'react-icons/fa6'
import { getData } from '../context/DataContext'

const MobileFilter = ({openFilter,setOpenFilter,search,setSearch,brand,priceRange,setPriceRange,category,handleCategoryChange,handleBrandChange,setCategory,setBrand}) => {
    const {categoryOnlyData,BrandOnlyData}=getData()
    const toggleFilter=()=>{
      setOpenFilter(!openFilter)
    }
  return (
    <>
    <div className='bg-gray-100 flex justify-between items-center md:hidden  px-4 p-2 mt-5'>
      <h1 className='font-semibold text-xl'>Filters</h1>
      <FaFilter  onClick={toggleFilter} className='text-gray-800'/>
    </div>
  
    {
      openFilter ? <div className='bg-gray-100 p-2 md:hidden'>

      <input type='text' placeholder='Saerch..'
      value={search} onChange={(e)=>setSearch(e.target.value)} className='bg-white w-full p-2 rounded-md border-gray-400 border-2'/>

<h1 className='mt-5 font-semibold text-xl'>Category</h1>
      <div className='flex mt-3 flex-col gap-2'>
        {
          categoryOnlyData?.map((item,index)=>{
                return<div key={index} className='flex gap-2' >
                  <input type="checkbox"name={item} checked={category==item} value={item} onChange={handleCategoryChange}/>
                  <button className='cursor-pointer uppercase '>{item}</button>
                  </div>
          })
        }
        
      </div>
      {/* brand only data */}
      <h1 className='mt-5 font-semibold text-xl mb-3'>Brand</h1>
     <select name="" id=""value={brand} onChange={handleBrandChange}
      className='bg-white w-full p-2 border-gray-200 border-2 rounded-md'>
      {
        BrandOnlyData.map((item,index)=>{
          return<option key={index} value={item}>{item.toUpperCase()}</option>
        })
      }
     </select>
     <h1 className='mt-5 font-semibold text-xl'>Price Range</h1>
      <div className='flex flex-col gap-2'>
        <label htmlFor=''>Price Range: ${priceRange[0]}-${priceRange[1]}</label>
        <input type='range'min="0" max="5000" value={priceRange[1]} onChange={(e)=>setPriceRange([priceRange[0],Number(e.target.value)])}  className='transition-all w-[200px]'/>
      </div>
      <button className='bg-red-500 text-white mt-5 rounded-md px-3 py-1 cursor-pointer' onClick={()=>{setSearch(''); setCategory('All'); setBrand('All'); setPriceRange([0,5000]);
        setOpenFilter(false)
      }}>Reset Filters</button>
      </div> :null
    }
  </>)
}

export default MobileFilter
