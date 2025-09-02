import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Welcome to School Management</h1>
      <p>Select an option below:</p>
      <ul>
        <li><Link href="/addSchool">Add School</Link></li>
        <li><Link href="/showSchools">Show Schools</Link></li>
      </ul>
    </div>
  );
}
