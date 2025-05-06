const estacionamentoModel = {
  veiculos: JSON.parse(localStorage.getItem('veiculos')) || [],
  salvar() {
    localStorage.setItem('veiculos', JSON.stringify(this.veiculos));
  },
  adicionar(veiculo) {
    this.veiculos.push(veiculo);
    this.salvar();
  },
  atualizar(index, veiculo) {
    this.veiculos[index] = veiculo;
    this.salvar();
  },
  listar() {
    return this.veiculos;
  }
};

const estacionamentoView = {
  init() {
    this.form = document.getElementById('formulario');
    this.lista = document.querySelector('#tabela-veiculos tbody');

    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const veiculo = {
        proprietario: document.getElementById('proprietario').value,
        cpf: document.getElementById('cpf').value,
        placa: document.getElementById('placa').value,
        modelo: document.getElementById('modelo').value
      };
      estacionamentoController.adicionarVeiculo(veiculo);
      this.form.reset();
    });

    this.renderizar();
  },

  renderizar() {
    this.lista.innerHTML = '';
    const veiculos = estacionamentoModel.listar();

    veiculos.forEach(({ proprietario, cpf, placa, modelo }, index) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${proprietario}</td>
        <td>${cpf}</td>
        <td>${placa}</td>
        <td>${modelo}</td>
        <td><button class="editar-btn" data-index="${index}">Editar</button></td>
      `;
      this.lista.appendChild(tr);
    });

    document.querySelectorAll('.editar-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const index = e.target.dataset.index;
        this.mostrarFormularioEdicao(index);
      });
    });
  },

  mostrarFormularioEdicao(index) {
    const veiculo = estacionamentoModel.veiculos[index];
    document.getElementById('edit-proprietario').value = veiculo.proprietario;
    document.getElementById('edit-cpf').value = veiculo.cpf;
    document.getElementById('edit-placa').value = veiculo.placa;
    document.getElementById('edit-modelo').value = veiculo.modelo;

    document.getElementById('editar-veiculo').style.display = 'block';

    const form = document.getElementById('form-edicao');
    form.onsubmit = (e) => {
      e.preventDefault();
      const atualizado = {
        proprietario: document.getElementById('edit-proprietario').value,
        cpf: document.getElementById('edit-cpf').value,
        placa: document.getElementById('edit-placa').value,
        modelo: document.getElementById('edit-modelo').value
      };
      estacionamentoModel.atualizar(index, atualizado);
      this.renderizar();
      document.getElementById('editar-veiculo').style.display = 'none';
    }
  }
};

const estacionamentoController = {
  adicionarVeiculo(veiculo) {
    estacionamentoModel.adicionar(veiculo);
    estacionamentoView.renderizar();
  }
};

document.addEventListener('DOMContentLoaded', () => estacionamentoView.init());