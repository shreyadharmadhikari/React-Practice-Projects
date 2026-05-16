export default function LoginForm() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        document.getElementById("username").value = "";
        document.getElementById("userpassword").value = "";
      }}
    >
      <input type="text" placeholder="Enter Username" required id="username" />
      <input
        type="password"
        placeholder="Enter Password"
        required
        id="userpassword"
      />
      <button type="submit">Submit</button>
    </form>
  );
}
