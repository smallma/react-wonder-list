const footerStyle = {
  position: 'absolute',
  bottom: 0,
  left: '50%',
  marginLeft: -109
};

export default function Footer() {
  return (
    <footer style={footerStyle}>
      <p className="text-center copyRight">@ 2015 smallma. All Rights Reserved.</p>
    </footer>
  );
}
