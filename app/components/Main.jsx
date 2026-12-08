import { useState } from 'react';
import { setItemHasBought } from '../actions/action';

const styles = {
  container: {
    margin: '0 auto',
    maxWidth: 1300,
  },
  item: {
    marginTop: 20,
    padding: 40,
  },
  imgArea: {
    maxWidth: 200,
    margin: '0 auto 17px',
    textAlign: 'center'
  },
  img: {
    width: 150,
  },
  bought: {
    opacity: 0.3,
  },
  notBuy: {

  },
  info: {
    main: {
      maxWidth: 400,
    },
    class: {
      fontSize: 18,
    },
    name: {
      fontSize: 22,
    },
    Cost: {
      fontSize: 14,
    },
    describe: {
      marginTop: 6,
      fontSize: 14
    },
    date: {
      position: 'absolute',
      top: 0,
      right: 0,
      fontSize: 12,
      color: 'gray'
    }
  }
};

export default function Main({ items, classes, onChange }) {
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState('');

  async function toggleBought(bought) {
    try {
      await setItemHasBought(selected, bought);
      await onChange();
      setSelected(null);
      setError('');
    } catch {
      setError('無法更新購買狀態，請稍後再試。');
    }
  }

  return (
    <div className="row" style={styles.container}>
      {items.map(item => {
        const title = item.get('name');
        const classId = item.get('classId')?.id;
        const image = item.get('image')?.url();
        const category = classes.find(entry => entry.id === classId)?.get('name');
        return (
          <div className="items col-xs-10 col-sm-10 col-md-6 col-lg-6" key={item.id} style={styles.item}>
            <button type="button" className="btn btn-link" onClick={() => setSelected(item)}>
              {title} - {item.get('subtitle') || ''}
            </button>
            <div className="row" style={item.get('hasBought') ? styles.bought : styles.notBuy}>
              <div style={styles.imgArea} className="col-xs-12 col-sm-4 col-md-4 col-lg-4">
                {image && <img style={styles.img} src={image} alt={title} />}
              </div>
              <div style={styles.info.main} className="item__info col-xs-12 col-sm-8 col-md-8 col-lg-8">
                <div style={styles.info.class}>{category}</div>
                <div style={styles.info.cost}>NT$ {item.get('price')}</div>
                <div style={styles.info.describe}>{item.get('describe')}</div>
                <div style={styles.info.date}>{item.createdAt?.toISOString().substring(0, 10)}</div>
              </div>
            </div>
          </div>
        );
      })}
      {selected && (
        <dialog open aria-label="Do you have it?">
          <p>You can set this item has bought or not.</p>
          <button type="button" onClick={() => toggleBought(true)}>Yes, has bought!</button>
          <button type="button" onClick={() => toggleBought(false)}>No, I don't have it!</button>
          <button type="button" onClick={() => setSelected(null)}>關閉</button>
          {error && <p role="alert">{error}</p>}
        </dialog>
      )}
    </div>
  );
}
