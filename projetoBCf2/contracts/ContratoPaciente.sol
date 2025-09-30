// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.7.0 <0.9.0;

contract ContratoPaciente {
    struct Paciente {
        string name;
        uint age;
        string cpf;
        string homeAddress;
        string cep;
        string complemento;
    }

    mapping(address => Paciente) public pacientes;

    function cadastrarPaciente(
        string memory _name,
        uint _age,
        string memory _cpf,
        string memory _homeAddress,
        string memory _cep,
        string memory _complemento
    ) public {
        require(bytes(_name).length > 0, "Nome invalido");
        require(_age >= 12, "Idade minima 12 anos");

        pacientes[msg.sender] = Paciente(_name, _age, _cpf, _homeAddress, _cep, _complemento);
    }

    function getPaciente(address _addr) public view returns (
        string memory, uint, string memory, string memory, string memory, string memory
    ) {
        Paciente memory p = pacientes[_addr];
        return (p.name, p.age, p.cpf, p.homeAddress, p.cep, p.complemento);
    }
}
