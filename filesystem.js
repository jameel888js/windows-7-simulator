const VIRTUAL_FS = {
  name: "C:",
  type: "folder",
  children: {
    "Users": {
      name: "Users",
      type: "folder",
      children: {
        "User": {
          name: "User",
          type: "folder",
          children: {
            "Desktop": { name: "Desktop", type: "folder", children: {} },
            "Documents": {
              name: "Documents",
              type: "folder",
              children: {
                "Welcome.txt": { name: "Welcome.txt", type: "file", content: "Welcome to Windows 7 Parody Mobile Edition!\nCreated with Vanilla HTML/CSS/JS." }
              }
            },
            "Pictures": {
              name: "Pictures",
              type: "folder",
              children: {
                "Sample.png": { name: "Sample.png", type: "file", content: "[Image Data]" }
              }
            }
          }
        }
      }
    },
    "Program Files": { name: "Program Files", type: "folder", children: {} },
    "Windows": { name: "Windows", type: "folder", children: {} }
  }
};

function getNodeByPath(pathStr) {
  const parts = pathStr.split("/").filter(p => p.length > 0 && p !== "C:");
  let curr = VIRTUAL_FS;
  for (let part of parts) {
    if (curr.children && curr.children[part]) {
      curr = curr.children[part];
    } else {
      return null;
    }
  }
  return curr;
}