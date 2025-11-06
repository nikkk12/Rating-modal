import React from 'react'

const Container =
 ({children,
   className,
   bgColor,
   width,
   height, 
   display,
   bordered
  }) => {
  return (
    <div className={className} style=
    {{
      backgroundColor: bgColor,
      width: width, 
      height: height,
      display: display,   
      borderRadius: bordered 
    }}>
    {children}</div>
  )
}

export default Container