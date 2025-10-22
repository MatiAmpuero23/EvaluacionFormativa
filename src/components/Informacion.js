import React from 'react';
function InformacionPrincipal() {
  return (
    <div className='row mt-3' >
      <div className='col-lg-6'>
        <div className="card" style={{ width: '20rem' }}>
          <div className="card-body">
            <h5 className="card-title">Vision</h5>
            <h6 className="card-subtitle mb-2 text-body-secondary"></h6>
            <p className="card-text">  Ser reconocidos como líderes en el sector tecnológico,
              destacándonos por nuestra innovación, calidad y compromiso
              con la satisfacción del cliente a nivel global.</p>
          </div>
        </div>

      </div>


      <div className='col-lg-6'>
        <div className="card" style={{ width: '20rem' }}>
          <div className="card-body">
            <h5 className="card-title">Mision</h5>
            <h6 className="card-subtitle mb-2 text-body-secondary"></h6>
            <p className="card-text">  Brindar soluciones tecnológicas innovadoras y de alta calidad
          que impulsen el crecimiento y éxito de nuestros clientes,
          a través de un equipo comprometido y apasionado por la excelencia.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InformacionPrincipal;