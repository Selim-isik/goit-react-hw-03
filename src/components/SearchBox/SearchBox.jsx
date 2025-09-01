import styles from "./SearchBox.module.css";

const SearchBox = ({ value, onChange }) => {
  return (
    <div className={styles.searchBox}>
      <label className={styles.label}>
        Ara
        <input
          className={styles.input}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="İsim ile ara..."
        />
      </label>
    </div>
  );
};

export default SearchBox;
