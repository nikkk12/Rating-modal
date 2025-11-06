import React from 'react'

const Button = ({onClick,children,className,bgColor, width , height , bordered}) => {
  return (
    <button
        onClick={onClick}
        className={className} style={{
        backgroundColor: 
        bgColor, 
        width:width, 
        height:height,
        borderRadius: bordered
    }}>{children}</button>
  )
}

export default Button