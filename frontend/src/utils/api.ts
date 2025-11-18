const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export async function uploadCertificate(file: File): Promise<{ cid: string; url: string }> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Upload failed");
  }

  return response.json();
}

export async function getShipment(id: string) {
  const response = await fetch(`${API_URL}/shipments/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch shipment");
  }
  return response.json();
}

export async function getSupplierShipments(address: string) {
  const response = await fetch(`${API_URL}/suppliers/${address}/shipments`);
  if (!response.ok) {
    throw new Error("Failed to fetch shipments");
  }
  return response.json();
}

export async function getManufacturerShipments(address: string) {
  const response = await fetch(`${API_URL}/manufacturers/${address}/shipments`);
  if (!response.ok) {
    throw new Error("Failed to fetch shipments");
  }
  return response.json();
}

export async function getUser(address: string) {
  const response = await fetch(`${API_URL}/users/${address}`);
  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }
  return response.json();
}

export async function registerUser(data: { address: string; name?: string; email?: string; role?: string }) {
  const response = await fetch(`${API_URL}/users/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Registration failed");
  }

  return response.json();
}

