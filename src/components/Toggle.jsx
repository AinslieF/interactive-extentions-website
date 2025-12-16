import Switch from "react-switch";

function Toggle({ isActive, onToggle }) {
  return (
    <Switch
      checked={isActive}
      onChange={onToggle}
      onColor="#EE5F54"    
      height={28}            
      width={50}              
      uncheckedIcon={false}
      checkedIcon={false}
    />
  );
}

export default Toggle;
