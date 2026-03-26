import React from 'react'
import Link from 'next/link'


export default function CoursePage() {
  return (
    <>
      <main>
        <div>
          <h1>Course Page</h1>
        </div>
      </main>
      <main>
        <ul>
          <li>
            <Link href={'/course/course-details/course-1'}>
            Course 1
            </Link>
          </li>
          <li>
            <Link href={'/course/course-details/course-2'}>
            Course 2
            </Link>
          </li>
          <li>
            <Link href={'/course/course-details/course-3'}>
            Course 3
            </Link>
          </li>
          <li>
            <Link href={'/course/course-details/course-4'}>
            Course 4
            </Link>
          </li>
          <li>
            <Link href={'/course/course-details/course-5'}>
            Course 5
            </Link>
          </li>
          <li>
            <Link href={'/course/course-details/course-6'}>
            Course 6
             </Link>
          </li>
          <li>
            <Link href={'/course/course-details/course-7'}>
            Course 7
            </Link>
          </li>
          <li>
            <Link href={'/course/course-details/course-8'}>
            Course 8
            </Link>
          </li>
        </ul>
      </main>
    </>

  )
}
