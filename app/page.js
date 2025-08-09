export default function Home() {
  return (
    <>
      <h2 className="text-textPrimary text-5xl">Hello World</h2>
      <p className="text-surface">This is a simple Next.js application.</p>
      <p className="text-error">lorem ipsum dolor sit amet</p>
      <button className="bg-primary text-primary-text">Click Me</button>
      <input type="text" placeholder="name" className="primary" />
      <button className="btn-primary">click me</button>
      <button className="my-btn">click me</button>

      <div className="">
        <h2>Category</h2>
        <ul className="flex space-x-2 *:rounded-full *:border *:border-orange-100 *:bg-orange-50 *:px-2 *:py-0.5 dark:text-orange-300 dark:*:border-orange-500/15 dark:*:bg-orange-500/10">
          <li>MongoDB</li>
          <li>ExpressJS</li>
          <li>ReactJS</li>
          <li>NextJS</li>
        </ul>
      </div>
    </>
  );
}
