import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"


const ProtectAccess=({children})=>{
    const {user}=useSelector(store=>store.auth)

    const navigate=useNavigate()

  useEffect(()=>{
    if(user===null || user?.role!=="requiter"){
        navigate('/')

    }

  },[])

    return <>children</>
}

export default ProtectAccess