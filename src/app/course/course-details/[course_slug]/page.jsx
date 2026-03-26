import React from 'react'

export default async function page({params}) {
    // console.log(params)
    const resolvedParams=await params;
    return (
        <>
            <main>
               <h2> This is the course details page</h2>
            </main>

            <main>
                <h2> This is the course {resolvedParams.course_slug}</h2>
            </main>
        </>
    )
}
