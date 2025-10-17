'use client'

import React, { useEffect } from 'react'

interface InfiniteSliderProps {
    children: React.ReactNode
    speed?: number
    gap?: number
    className?: string
    reverse?: boolean
}

export const InfiniteSlider: React.FC<InfiniteSliderProps> = ({
    children,
    speed = 30,
    gap = 24,
    className = '',
    reverse = false,
}) => {
    const childrenArray = React.Children.toArray(children)

    useEffect(() => {
        // Inject the keyframes animation
        const style = document.createElement('style')
        style.textContent = `
            @keyframes infiniteScroll {
                0% {
                    transform: translateX(0);
                }
                100% {
                    transform: translateX(-50%);
                }
            }
            @keyframes infiniteScrollReverse {
                0% {
                    transform: translateX(-50%);
                }
                100% {
                    transform: translateX(0);
                }
            }
        `
        document.head.appendChild(style)

        return () => {
            document.head.removeChild(style)
        }
    }, [])

    return (
        <div className={`relative overflow-hidden ${className}`}>
            <div
                className="flex"
                style={{
                    gap: `${gap}px`,
                    animation: `${reverse ? 'infiniteScrollReverse' : 'infiniteScroll'} ${speed}s linear infinite`,
                    minWidth: '200%',
                } as React.CSSProperties}
            >
                {/* First set of items */}
                {childrenArray.map((child, index) => (
                    <div key={`first-${index}`} className="flex-shrink-0">
                        {child}
                    </div>
                ))}
                {/* Duplicate set for seamless loop */}
                {childrenArray.map((child, index) => (
                    <div key={`second-${index}`} className="flex-shrink-0">
                        {child}
                    </div>
                ))}
            </div>
        </div>
    )
}