
const Button = ({btnName, className}) => {
  return (
    <button className={`py-3.75 px-6.25  hover:bg-[#243049] rounded-[10px] border border-lineClr ${className}`}>{btnName}</button>
  )
}

export default Button