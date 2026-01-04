import Swal from "sweetalert2";

export async function submitPipeline(nodes, edges) {
  try {
    const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nodes,
        edges,
      }),
    });

    const result = await response.json();

    Swal.fire({
      title: `Pipeline Summary:`,
      html: `
        <p><b>Nodes:</b> ${result.num_nodes}</p>
        <p><b>Edges:</b> ${result.num_edges}</p>
        <p><b>DAG:</b> ${result.is_dag ? "Yes ✅" : "No ❌"}</p>
      `,
      icon: "success",
      confirmButtonText: "OK",
    });
  } catch (error) {
    Swal.fire({
      title: "Error",
      text: "Backend error!",
      icon: "error",
    });
  }
}
