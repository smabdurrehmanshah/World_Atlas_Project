import { ClipLoader } from "react-spinners"

export const Loading = () => {
  return <div className="loader">
    <ClipLoader color="#3a4ed5" size={50}/>
  </div>
}