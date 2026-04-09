interface RickCardProps {
  image: string;
  name: string;
  status: string;
  species: string;
}


export function RickCard({ image, name, status, species }: RickCardProps) {
  return (
    <li
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              overflow: "hidden",
              background: "#fafafa",
            }}
          >
            <img
              src={image}
              style={{ width: "100%", display: "block", aspectRatio: "1" }}
              loading="lazy"
            />
            <div style={{ padding: 8 }}>
              <strong style={{ fontSize: "0.95rem" }}>{name}</strong>
              <div style={{ fontSize: "0.8rem", color: "#555" }}>
                {status} · {species}
              </div>
            </div>
          </li>
  );
}