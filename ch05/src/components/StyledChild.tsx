import styled from "styled-components";

const Button = styled.button`
  background:transparent;
  border-radius:3px;
  border: 2px solid #bf4f4f;
  color: #bf4f4f;
  margin: 0 1em;
  padding: 0.25em 1em;
`
export default function StyledChild() {
    return (
        <>
        <Button>Click</Button>
        </>
    )
}