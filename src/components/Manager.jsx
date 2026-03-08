import React, { useEffect } from 'react'
import { useRef, useState } from 'react'
const Manager = () => {
    const ref = useRef()
    const ref2 = useRef()
    const [form, setform] = useState({
        site: "",
        username: "",
        password: ""
    })
    const [passArray, setPassArray] = useState([])
    useEffect(() => {
        let pass = localStorage.getItem("pass")
        if (pass) {
            setPassArray(JSON.parse(pass))
        }
        console.log(passArray)
    }, [])
    const savePassword = () => {
        const updatedarray = [...passArray, form]
        setPassArray(updatedarray)
        localStorage.setItem("pass", JSON.stringify(updatedarray));
        console.log(passArray)
        setform({ site: "", username: "", password: "" });
    }
    const showpassword = async (params) => {
        ref2.current.type = ref2.current.type === "password" ? "text" : "password";

        if (ref.current.innerHTML == "visibility") {
            ref.current.innerHTML = "visibility_off"

        }
        else {
            ref.current.innerHTML = "visibility"
        }
    }
    const handleedit = (e, index) => {
        if (passArray.length !== 0) {
        const updatedArray = [...passArray]
        updatedArray.splice(index, 1);
        setPassArray(updatedArray);             
        localStorage.setItem("pass", JSON.stringify(updatedArray)); 
    }
        setform(passArray[index ])
    }
   const handledelete = (e, index) => {
    if (passArray.length !== 0) {
        const updatedArray = [...passArray]
        updatedArray.splice(index, 1);
        setPassArray(updatedArray);             
        localStorage.setItem("pass", JSON.stringify(updatedArray)); 
    }
};


    const handlechange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }
    return (
        <>
            <div className=' mx-auto bg-slate-50 mycontainer'>
                <h1 className='text-4xl font-bold text-center'>
                    <span className='text-green-800 text-2xl'>&lt;</span>
                    <span className="text-2xl">Pass</span>
                    <span className='text-green-800 text-2xl'>OP/&gt;</span>
                </h1>
                <p className='text-green-900 text-center text-lg'>Your own password Manager</p>
                <div className="text-white flex gap-3 flex-col p-4">
                    <input onChange={handlechange} value={form.site} name='site' placeholder='Enter website URL' className='border px-4 py-1 border-green-500 w-full text-black rounded-full' type="text" />
                    <div className="flex w-full gap-8 justify-between">
                        <input onChange={handlechange} value={form.username} name='username' placeholder='Enter username' className='border px-4 py-1 border-green-500 w-full text-black rounded-full' type="text" />
                        <div className='flex relative'>
                            <input ref={ref2} onChange={handlechange} value={form.password} name='password' placeholder='Enter Password' className=' border px-4 py-1 border-green-500 w-full text-black rounded-full' type="password" />
                            <span ref={ref} onClick={showpassword} className="cursor-pointer absolute right-0 p-1 text-black material-symbols-outlined">
                                visibility
                            </span>
                        </div>

                    </div>

                    <button onClick={savePassword} className='text-black flex justify-center items-center bg-green-500 rounded-full px-4 py-2 w-fit mx-auto hover:'>
                        <span className="material-symbols-outlined text-black">
                            add
                        </span>
                        Add Password
                    </button>
                </div>
                <div className="passwords">
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                    {passArray.length == 0 && <div>No passwords to show</div>}
                    {passArray.length != 0 && <table className="rounded-md overflow-hidden table-auto w-full">
                        <thead className=' bg-green-800 text-white'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100 '>
                            {passArray.map((f, index) => {

                                return <tr key={index}>
                                    <td className='py-2 border border-white text-center w-32'><a href={f.site} target="_blank" >{f.site}</a></td>
                                    <td className='py-2 border border-white text-center w-32'>{f.username}</td>
                                    <td className='py-2 border border-white text-center w-32'>{f.password}<span onClick={(e) => {
                                        navigator.clipboard.writeText(f.password)
                                    }} className="cursor-pointer material-symbols-outlined">
                                        content_copy
                                    </span></td>
                                    <td className='py-2 border border-white text-center w-32'>
                                        <span onClick={(e) => handleedit(e, index)} className="material-symbols-outlined">
                                            edit
                                        </span>
                                        <span onClick={(e) => handledelete(e, index)} className="material-symbols-outlined">
                                            delete
                                        </span>
                                    </td>
                                </tr>
                            })
                            }
                        </tbody>
                    </table>}
                </div>
            </div>
        </>
    )
}

export default Manager
