import {useState} from "react";

export default function HexConverter() {
  const [rgb, setRGB] = useState('');

  const hexToRgb = (hex) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${r}, ${g}, ${b})`;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
  }

  const handleChange = (e) => {
    const value = e.target.value.trim();

    if (!/^#\w{6}$/.test(value)) return;

    if (!/^#[A-Fa-f0-9]{6}$/.test(value)) {
      setRGB('Ошибка!');
      document.body.style.backgroundColor = '#CB4C39';
    } else {
      setRGB(hexToRgb(value));
      document.body.style.backgroundColor = value;
    }

  };

  return (
    <form className="form" autoComplete="off" onSubmit={handleSubmit}>
      <input type="text" id="hex" onChange={handleChange}/>
      <div className="rgb_result">{rgb}
      </div>
    </form>
  );
}