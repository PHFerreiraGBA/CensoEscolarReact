import {
  Button,
  Col,
  Form,
  OverlayTrigger,
  Row,
  Table,
  Tooltip,
  Modal,
} from 'react-bootstrap';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  TrashIcon,
} from '@phosphor-icons/react';
import { useEffect, useState } from 'react';

const InstituicaoEnsino = () => {
  const buscarHandleClick = (event) => {};

  const handleClickAdicionarIE = (event) => {
    console.log('Adicionando uma IE');
  };

  const [top10, setTop10] = useState([]);
  const [mostrarModalDemo, setMostrarModalDemo] = useState(false);
  const [escolaParaExcluir, setEscolaParaExcluir] = useState(null);

  const handleFecharDemo = () => setMostrarModalDemo(false);
  const handleAbrirDemo = () => setMostrarModalDemo(true);

  const handleFecharLixeira = () => setEscolaParaExcluir(null);
  const handleAbrirLixeira = (escola) => setEscolaParaExcluir(escola);

  async function buscarDadosDaIE() {
    fetch('http://localhost:5000/instituicoesensino')
      .then((api) => api.json())
      .then((data) => {
        const lista = Array.isArray(data) ? data : [];
        const organized = [...lista]
          .sort((a, b) => Number(b.QT_MAT_BAS ?? 0) - Number(a.QT_MAT_BAS ?? 0))
          .slice(0, 10);
        return organized;
      })
      .then((organized) => setTop10(organized))
      .catch((e) => console.error('Erro ao carregar dados:', e));
  }

  const handleDeletarIE = async (id) => {
    if (id === undefined || id === null) return;

    setEscolaParaExcluir(null);

    try {
      const response = await fetch(
        `http://localhost:5000/instituicoesensino/${encodeURIComponent(id)}`,
        {
          method: 'DELETE',
        },
      );

      if (response.ok) {
        await buscarDadosDaIE();
      } else {
        console.error('Erro ao deletar na API:', response.status);
      }
    } catch (error) {
      console.error('Erro de conexão ao deletar:', error);
    }
  };

  useEffect(() => {
    buscarDadosDaIE();
  }, []);

  return (
    <>
      {/* Barra de Busca */}
      <Row className="pt-4 mb-4">
        <Col xs="10" lg="10">
          <Form.Control type="text" placeholder="Busca" />
        </Col>
        <Col xs="2" lg="2" className="d-flex gap-2">
          <OverlayTrigger placement="top" overlay={<Tooltip>Buscar</Tooltip>}>
            <Button onClick={buscarHandleClick}>
              <MagnifyingGlassIcon weight="bold" />
            </Button>
          </OverlayTrigger>
          <OverlayTrigger
            placement="top"
            overlay={<Tooltip>Adicionar</Tooltip>}
          >
            <Button onClick={handleClickAdicionarIE}>
              <PlusIcon weight="bold" />
            </Button>
          </OverlayTrigger>
        </Col>
      </Row>

      {/* Tabela */}
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Nome</th>
            <th>Cidade</th>
            <th>Estado</th>
            <th>Matrículas - Educação Básica</th>
            <th className="text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          {top10.map((escola, i) => (
            <tr key={String(escola.id ?? i)}>
              <td>{i + 1}</td>
              <td>{escola.NO_ENTIDADE}</td>
              <td>{escola.NO_MUNICIPIO}</td>
              <td>{escola.NO_UF}</td>
              <td>{Number(escola.QT_MAT_BAS ?? 0)}</td>
              <td className="text-center">
                <OverlayTrigger
                  placement="top"
                  overlay={<Tooltip>Excluir</Tooltip>}
                >
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleAbrirLixeira(escola)}
                  >
                    <TrashIcon weight="bold" />
                  </Button>
                </OverlayTrigger>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Modal único de confirmação de exclusão */}
      <Modal
        show={Boolean(escolaParaExcluir)}
        onHide={handleFecharLixeira}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Confirmar exclusão</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          Tem certeza que deseja excluir{' '}
          <strong>
            {escolaParaExcluir?.NO_ENTIDADE ?? 'esta instituição'}
          </strong>
          ?
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={handleFecharLixeira}>
            Não
          </Button>
          <Button
            variant="danger"
            onClick={() => handleDeletarIE(escolaParaExcluir?.id)}
          >
            Sim
          </Button>
        </Modal.Footer>
      </Modal>

      <Button variant="primary" onClick={handleAbrirDemo}>
        Abrir Diálogo
      </Button>

      <Modal show={mostrarModalDemo} onHide={handleFecharDemo}>
        <Modal.Header closeButton>
          <Modal.Title>
            Há muito tempo, em uma galáxia muito longínqua...
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>
            É um período de guerra civil. Espaçonaves rebeldes, atacando de uma
            base escondida, obtiveram sua primeira vitória contra o malvado
            Império Galáctico.
          </p>
          <p>
            Durante a batalha, espiões rebeldes conseguiram roubar os planos
            secretos para a arma final do império, A Estrela da Morte, uma
            estação espacial blindada com o poder de destruir um planeta
            inteiro.
          </p>
          <p>
            Perseguida pelos sinistros agentes do Império, A Princesa Leia corre
            para casa a bordo de sua nave estelar, levando os planos roubados
            que podem salvar seu povo e devolver a liberdade à galáxia...
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={handleFecharDemo}>
            Fechar
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default InstituicaoEnsino;
