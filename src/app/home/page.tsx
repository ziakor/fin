import {useState} from "react";

export default function HomePage() {
  const [toto, setToto] = useState("")
  return (
    <div>{toto}</div>
  )
}