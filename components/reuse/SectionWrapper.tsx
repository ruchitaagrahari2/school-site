import React from 'react'

const SectionWrapper = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className='relative'>
            <div className="top-animation" />
            {children}
            <div className="bottom-animation" />
        </div>
    )
}

export default SectionWrapper