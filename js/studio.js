(function(){
const BUILD={"abi":[{"inputs":[{"internalType":"string","name":"name_","type":"string"},{"internalType":"string","name":"symbol_","type":"string"},{"internalType":"uint8","name":"decimals_","type":"uint8"},{"internalType":"uint256","name":"initialSupply","type":"uint256"},{"internalType":"address","name":"recipient","type":"address"},{"internalType":"bool","name":"mintable_","type":"bool"},{"internalType":"bool","name":"burnable_","type":"bool"}],"stateMutability":"nonpayable","type":"constructor"},{"inputs":[],"name":"BurningDisabled","type":"error"},{"inputs":[{"internalType":"address","name":"spender","type":"address"},{"internalType":"uint256","name":"allowance","type":"uint256"},{"internalType":"uint256","name":"needed","type":"uint256"}],"name":"ERC20InsufficientAllowance","type":"error"},{"inputs":[{"internalType":"address","name":"sender","type":"address"},{"internalType":"uint256","name":"balance","type":"uint256"},{"internalType":"uint256","name":"needed","type":"uint256"}],"name":"ERC20InsufficientBalance","type":"error"},{"inputs":[{"internalType":"address","name":"approver","type":"address"}],"name":"ERC20InvalidApprover","type":"error"},{"inputs":[{"internalType":"address","name":"receiver","type":"address"}],"name":"ERC20InvalidReceiver","type":"error"},{"inputs":[{"internalType":"address","name":"sender","type":"address"}],"name":"ERC20InvalidSender","type":"error"},{"inputs":[{"internalType":"address","name":"spender","type":"address"}],"name":"ERC20InvalidSpender","type":"error"},{"inputs":[],"name":"MintingDisabled","type":"error"},{"inputs":[],"name":"NotOwner","type":"error"},{"inputs":[],"name":"ZeroAddress","type":"error"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"owner","type":"address"},{"indexed":true,"internalType":"address","name":"spender","type":"address"},{"indexed":false,"internalType":"uint256","name":"value","type":"uint256"}],"name":"Approval","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"previousOwner","type":"address"},{"indexed":true,"internalType":"address","name":"newOwner","type":"address"}],"name":"OwnershipTransferred","type":"event"},{"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"from","type":"address"},{"indexed":true,"internalType":"address","name":"to","type":"address"},{"indexed":false,"internalType":"uint256","name":"value","type":"uint256"}],"name":"Transfer","type":"event"},{"inputs":[{"internalType":"address","name":"owner","type":"address"},{"internalType":"address","name":"spender","type":"address"}],"name":"allowance","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"spender","type":"address"},{"internalType":"uint256","name":"value","type":"uint256"}],"name":"approve","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"account","type":"address"}],"name":"balanceOf","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"uint256","name":"amount","type":"uint256"}],"name":"burn","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"account","type":"address"},{"internalType":"uint256","name":"amount","type":"uint256"}],"name":"burnFrom","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"burnable","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"decimals","outputs":[{"internalType":"uint8","name":"","type":"uint8"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"amount","type":"uint256"}],"name":"mint","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"mintable","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"name","outputs":[{"internalType":"string","name":"","type":"string"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"owner","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"renounceOwnership","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"symbol","outputs":[{"internalType":"string","name":"","type":"string"}],"stateMutability":"view","type":"function"},{"inputs":[],"name":"totalSupply","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"value","type":"uint256"}],"name":"transfer","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"from","type":"address"},{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"value","type":"uint256"}],"name":"transferFrom","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"newOwner","type":"address"}],"name":"transferOwnership","outputs":[],"stateMutability":"nonpayable","type":"function"}],"bytecode":"0x60806040523480156200001157600080fd5b50604051620010d4380380620010d4833981016040819052620000349162000373565b86866003620000448382620004d7565b506004620000538282620004d7565b5050506001600160a01b0383166200007e5760405163d92e233d60e01b815260040160405180910390fd5b60058054821515620100000262ff000019851580156101000261ffff1990941660ff8b16179390931716179091556200010757600580546301000000600160b81b03191663010000006001600160a01b038616908102919091179091556040516000907f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0908290a35b62000113838562000120565b50505050505050620005cb565b6001600160a01b038216620001505760405163ec442f0560e01b8152600060048201526024015b60405180910390fd5b6200015e6000838362000162565b5050565b6001600160a01b03831662000191578060026000828254620001859190620005a3565b90915550620002059050565b6001600160a01b03831660009081526020819052604090205481811015620001e65760405163391434e360e21b81526001600160a01b0385166004820152602481018290526044810183905260640162000147565b6001600160a01b03841660009081526020819052604090209082900390555b6001600160a01b038216620002235760028054829003905562000242565b6001600160a01b03821660009081526020819052604090208054820190555b816001600160a01b0316836001600160a01b03167fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef836040516200028891815260200190565b60405180910390a3505050565b634e487b7160e01b600052604160045260246000fd5b600082601f830112620002bd57600080fd5b81516001600160401b0380821115620002da57620002da62000295565b604051601f8301601f19908116603f0116810190828211818310171562000305576200030562000295565b81604052838152602092508660208588010111156200032357600080fd5b600091505b8382101562000347578582018301518183018401529082019062000328565b6000602085830101528094505050505092915050565b805180151581146200036e57600080fd5b919050565b600080600080600080600060e0888a0312156200038f57600080fd5b87516001600160401b0380821115620003a757600080fd5b620003b58b838c01620002ab565b985060208a0151915080821115620003cc57600080fd5b50620003db8a828b01620002ab565b965050604088015160ff81168114620003f357600080fd5b606089015160808a015191965094506001600160a01b03811681146200041857600080fd5b92506200042860a089016200035d565b91506200043860c089016200035d565b905092959891949750929550565b600181811c908216806200045b57607f821691505b6020821081036200047c57634e487b7160e01b600052602260045260246000fd5b50919050565b601f821115620004d2576000816000526020600020601f850160051c81016020861015620004ad5750805b601f850160051c820191505b81811015620004ce57828155600101620004b9565b5050505b505050565b81516001600160401b03811115620004f357620004f362000295565b6200050b8162000504845462000446565b8462000482565b602080601f8311600181146200054357600084156200052a5750858301515b600019600386901b1c1916600185901b178555620004ce565b600085815260208120601f198616915b82811015620005745788860151825594840194600190910190840162000553565b5085821015620005935787850151600019600388901b60f8161c191681555b5050505050600190811b01905550565b80820180821115620005c557634e487b7160e01b600052601160045260246000fd5b92915050565b610af980620005db6000396000f3fe608060405234801561001057600080fd5b506004361061010b5760003560e01c806370a08231116100a257806395d89b411161007157806395d89b411461023b578063a07c7ce414610243578063a9059cbb14610256578063dd62ed3e14610269578063f2fde38b146102a257600080fd5b806370a08231146101c5578063715018a6146101ee57806379cc6790146101f65780638da5cb5b1461020957600080fd5b8063313ce567116100de578063313ce5671461017657806340c10f191461018b57806342966c68146101a05780634bf365df146101b357600080fd5b806306fdde0314610110578063095ea7b31461012e57806318160ddd1461015157806323b872dd14610163575b600080fd5b6101186102b5565b6040516101259190610929565b60405180910390f35b61014161013c366004610994565b610347565b6040519015158152602001610125565b6002545b604051908152602001610125565b6101416101713660046109be565b610361565b60055460405160ff9091168152602001610125565b61019e610199366004610994565b610385565b005b61019e6101ae3660046109fa565b6103ed565b60055461014190610100900460ff1681565b6101556101d3366004610a13565b6001600160a01b031660009081526020819052604090205490565b61019e610423565b61019e610204366004610994565b6104a9565b60055461022390630100000090046001600160a01b031681565b6040516001600160a01b039091168152602001610125565b6101186104e7565b6005546101419062010000900460ff1681565b610141610264366004610994565b6104f6565b610155610277366004610a35565b6001600160a01b03918216600090815260016020908152604080832093909416825291909152205490565b61019e6102b0366004610a13565b610504565b6060600380546102c490610a68565b80601f01602080910402602001604051908101604052809291908181526020018280546102f090610a68565b801561033d5780601f106103125761010080835404028352916020019161033d565b820191906000526020600020905b81548152906001019060200180831161032057829003601f168201915b5050505050905090565b6000336103558185856105ca565b60019150505b92915050565b60003361036f8582856105dc565b61037a85858561065f565b506001949350505050565b600554630100000090046001600160a01b031633146103b7576040516330cd747160e01b815260040160405180910390fd5b600554610100900460ff166103df5760405163af79b43760e01b815260040160405180910390fd5b6103e982826106be565b5050565b60055462010000900460ff1661041657604051634dee6bd960e11b815260040160405180910390fd5b61042033826106f4565b50565b600554630100000090046001600160a01b03163314610455576040516330cd747160e01b815260040160405180910390fd5b600554604051600091630100000090046001600160a01b0316907f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0908390a3600580546301000000600160b81b0319169055565b60055462010000900460ff166104d257604051634dee6bd960e11b815260040160405180910390fd5b6104dd8233836105dc565b6103e982826106f4565b6060600480546102c490610a68565b60003361035581858561065f565b600554630100000090046001600160a01b03163314610536576040516330cd747160e01b815260040160405180910390fd5b6001600160a01b03811661055d5760405163d92e233d60e01b815260040160405180910390fd5b6005546040516001600160a01b03808416926301000000900416907f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e090600090a3600580546001600160a01b039092166301000000026301000000600160b81b0319909216919091179055565b6105d7838383600161072a565b505050565b6001600160a01b038381166000908152600160209081526040808320938616835292905220546000198114610659578181101561064a57604051637dc7a0d960e11b81526001600160a01b038416600482015260248101829052604481018390526064015b60405180910390fd5b6106598484848403600061072a565b50505050565b6001600160a01b03831661068957604051634b637e8f60e11b815260006004820152602401610641565b6001600160a01b0382166106b35760405163ec442f0560e01b815260006004820152602401610641565b6105d78383836107ff565b6001600160a01b0382166106e85760405163ec442f0560e01b815260006004820152602401610641565b6103e9600083836107ff565b6001600160a01b03821661071e57604051634b637e8f60e11b815260006004820152602401610641565b6103e9826000836107ff565b6001600160a01b0384166107545760405163e602df0560e01b815260006004820152602401610641565b6001600160a01b03831661077e57604051634a1406b160e11b815260006004820152602401610641565b6001600160a01b038085166000908152600160209081526040808320938716835292905220829055801561065957826001600160a01b0316846001600160a01b03167f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925846040516107f191815260200190565b60405180910390a350505050565b6001600160a01b03831661082a57806002600082825461081f9190610aa2565b9091555061089c9050565b6001600160a01b0383166000908152602081905260409020548181101561087d5760405163391434e360e21b81526001600160a01b03851660048201526024810182905260448101839052606401610641565b6001600160a01b03841660009081526020819052604090209082900390555b6001600160a01b0382166108b8576002805482900390556108d7565b6001600160a01b03821660009081526020819052604090208054820190555b816001600160a01b0316836001600160a01b03167fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef8360405161091c91815260200190565b60405180910390a3505050565b60006020808352835180602085015260005b818110156109575785810183015185820160400152820161093b565b506000604082860101526040601f19601f8301168501019250505092915050565b80356001600160a01b038116811461098f57600080fd5b919050565b600080604083850312156109a757600080fd5b6109b083610978565b946020939093013593505050565b6000806000606084860312156109d357600080fd5b6109dc84610978565b92506109ea60208501610978565b9150604084013590509250925092565b600060208284031215610a0c57600080fd5b5035919050565b600060208284031215610a2557600080fd5b610a2e82610978565b9392505050565b60008060408385031215610a4857600080fd5b610a5183610978565b9150610a5f60208401610978565b90509250929050565b600181811c90821680610a7c57607f821691505b602082108103610a9c57634e487b7160e01b600052602260045260246000fd5b50919050565b8082018082111561035b57634e487b7160e01b600052601160045260246000fdfea264697066735822122056cd758cf3978a218694e9b3a07b8e2ab04ff4552575ecdbf6fa185a26c67a7764736f6c63430008180033"};
const SOURCE="// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport {ERC20} from \"@openzeppelin/contracts/token/ERC20/ERC20.sol\";\n\n/// @title OpenHelix standard token\n/// @notice Fixed-supply ERC-20 with optional owner minting and optional holder burning.\n///         Settings are chosen at deploy time and cannot be changed afterwards.\n///         Renouncing ownership permanently disables minting.\ncontract OpenHelixToken is ERC20 {\n    uint8 private _tokenDecimals;\n    bool public mintable;\n    bool public burnable;\n    address public owner;\n\n    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);\n\n    error NotOwner();\n    error MintingDisabled();\n    error BurningDisabled();\n    error ZeroAddress();\n\n    modifier onlyOwner() {\n        if (msg.sender != owner) revert NotOwner();\n        _;\n    }\n\n    constructor(\n        string memory name_,\n        string memory symbol_,\n        uint8 decimals_,\n        uint256 initialSupply,\n        address recipient,\n        bool mintable_,\n        bool burnable_\n    ) ERC20(name_, symbol_) {\n        if (recipient == address(0)) revert ZeroAddress();\n        _tokenDecimals = decimals_;\n        mintable = mintable_;\n        burnable = burnable_;\n        if (mintable_) {\n            owner = recipient;\n            emit OwnershipTransferred(address(0), recipient);\n        }\n        _mint(recipient, initialSupply);\n    }\n\n    function decimals() public view override returns (uint8) {\n        return _tokenDecimals;\n    }\n\n    function mint(address to, uint256 amount) external onlyOwner {\n        if (!mintable) revert MintingDisabled();\n        _mint(to, amount);\n    }\n\n    function burn(uint256 amount) external {\n        if (!burnable) revert BurningDisabled();\n        _burn(msg.sender, amount);\n    }\n\n    function burnFrom(address account, uint256 amount) external {\n        if (!burnable) revert BurningDisabled();\n        _spendAllowance(account, msg.sender, amount);\n        _burn(account, amount);\n    }\n\n    function transferOwnership(address newOwner) external onlyOwner {\n        if (newOwner == address(0)) revert ZeroAddress();\n        emit OwnershipTransferred(owner, newOwner);\n        owner = newOwner;\n    }\n\n    function renounceOwnership() external onlyOwner {\n        emit OwnershipTransferred(owner, address(0));\n        owner = address(0);\n    }\n}\n";
const ABI=BUILD.abi;
/* keccak256 of the code that a token made with BUILD.bytecode leaves on the blockchain. It is the same for every such token. */
const RUNTIME_HASH='0xdb5fc967b26877ea1fb7dab7a4b9c80fd76277aa2f21eb717efb1585970a1dc5';
/* Exact Standard-JSON input that reproduces BUILD.bytecode byte-for-byte (solc 0.8.24, optimizer 200, evm paris). Used for explorer verification. */
const VERIFY_INPUT={"language":"Solidity","sources":{"OpenHelixToken.sol":{"content":"// SPDX-License-Identifier: MIT\npragma solidity 0.8.24;\n\nimport {ERC20} from \"@openzeppelin/contracts/token/ERC20/ERC20.sol\";\n\n/// @title OpenHelix standard token\n/// @notice Fixed-supply ERC-20 with optional owner minting and optional holder burning.\n///         Settings are chosen at deploy time and cannot be changed afterwards.\n///         Renouncing ownership permanently disables minting.\ncontract OpenHelixToken is ERC20 {\n    uint8 private _tokenDecimals;\n    bool public mintable;\n    bool public burnable;\n    address public owner;\n\n    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);\n\n    error NotOwner();\n    error MintingDisabled();\n    error BurningDisabled();\n    error ZeroAddress();\n\n    modifier onlyOwner() {\n        if (msg.sender != owner) revert NotOwner();\n        _;\n    }\n\n    constructor(\n        string memory name_,\n        string memory symbol_,\n        uint8 decimals_,\n        uint256 initialSupply,\n        address recipient,\n        bool mintable_,\n        bool burnable_\n    ) ERC20(name_, symbol_) {\n        if (recipient == address(0)) revert ZeroAddress();\n        _tokenDecimals = decimals_;\n        mintable = mintable_;\n        burnable = burnable_;\n        if (mintable_) {\n            owner = recipient;\n            emit OwnershipTransferred(address(0), recipient);\n        }\n        _mint(recipient, initialSupply);\n    }\n\n    function decimals() public view override returns (uint8) {\n        return _tokenDecimals;\n    }\n\n    function mint(address to, uint256 amount) external onlyOwner {\n        if (!mintable) revert MintingDisabled();\n        _mint(to, amount);\n    }\n\n    function burn(uint256 amount) external {\n        if (!burnable) revert BurningDisabled();\n        _burn(msg.sender, amount);\n    }\n\n    function burnFrom(address account, uint256 amount) external {\n        if (!burnable) revert BurningDisabled();\n        _spendAllowance(account, msg.sender, amount);\n        _burn(account, amount);\n    }\n\n    function transferOwnership(address newOwner) external onlyOwner {\n        if (newOwner == address(0)) revert ZeroAddress();\n        emit OwnershipTransferred(owner, newOwner);\n        owner = newOwner;\n    }\n\n    function renounceOwnership() external onlyOwner {\n        emit OwnershipTransferred(owner, address(0));\n        owner = address(0);\n    }\n}\n"},"@openzeppelin/contracts/token/ERC20/ERC20.sol":{"content":"// SPDX-License-Identifier: MIT\n// OpenZeppelin Contracts (last updated v5.0.0) (token/ERC20/ERC20.sol)\n\npragma solidity ^0.8.20;\n\nimport {IERC20} from \"./IERC20.sol\";\nimport {IERC20Metadata} from \"./extensions/IERC20Metadata.sol\";\nimport {Context} from \"../../utils/Context.sol\";\nimport {IERC20Errors} from \"../../interfaces/draft-IERC6093.sol\";\n\n/**\n * @dev Implementation of the {IERC20} interface.\n *\n * This implementation is agnostic to the way tokens are created. This means\n * that a supply mechanism has to be added in a derived contract using {_mint}.\n *\n * TIP: For a detailed writeup see our guide\n * https://forum.openzeppelin.com/t/how-to-implement-erc20-supply-mechanisms/226[How\n * to implement supply mechanisms].\n *\n * The default value of {decimals} is 18. To change this, you should override\n * this function so it returns a different value.\n *\n * We have followed general OpenZeppelin Contracts guidelines: functions revert\n * instead returning `false` on failure. This behavior is nonetheless\n * conventional and does not conflict with the expectations of ERC20\n * applications.\n *\n * Additionally, an {Approval} event is emitted on calls to {transferFrom}.\n * This allows applications to reconstruct the allowance for all accounts just\n * by listening to said events. Other implementations of the EIP may not emit\n * these events, as it isn't required by the specification.\n */\nabstract contract ERC20 is Context, IERC20, IERC20Metadata, IERC20Errors {\n    mapping(address account => uint256) private _balances;\n\n    mapping(address account => mapping(address spender => uint256)) private _allowances;\n\n    uint256 private _totalSupply;\n\n    string private _name;\n    string private _symbol;\n\n    /**\n     * @dev Sets the values for {name} and {symbol}.\n     *\n     * All two of these values are immutable: they can only be set once during\n     * construction.\n     */\n    constructor(string memory name_, string memory symbol_) {\n        _name = name_;\n        _symbol = symbol_;\n    }\n\n    /**\n     * @dev Returns the name of the token.\n     */\n    function name() public view virtual returns (string memory) {\n        return _name;\n    }\n\n    /**\n     * @dev Returns the symbol of the token, usually a shorter version of the\n     * name.\n     */\n    function symbol() public view virtual returns (string memory) {\n        return _symbol;\n    }\n\n    /**\n     * @dev Returns the number of decimals used to get its user representation.\n     * For example, if `decimals` equals `2`, a balance of `505` tokens should\n     * be displayed to a user as `5.05` (`505 / 10 ** 2`).\n     *\n     * Tokens usually opt for a value of 18, imitating the relationship between\n     * Ether and Wei. This is the default value returned by this function, unless\n     * it's overridden.\n     *\n     * NOTE: This information is only used for _display_ purposes: it in\n     * no way affects any of the arithmetic of the contract, including\n     * {IERC20-balanceOf} and {IERC20-transfer}.\n     */\n    function decimals() public view virtual returns (uint8) {\n        return 18;\n    }\n\n    /**\n     * @dev See {IERC20-totalSupply}.\n     */\n    function totalSupply() public view virtual returns (uint256) {\n        return _totalSupply;\n    }\n\n    /**\n     * @dev See {IERC20-balanceOf}.\n     */\n    function balanceOf(address account) public view virtual returns (uint256) {\n        return _balances[account];\n    }\n\n    /**\n     * @dev See {IERC20-transfer}.\n     *\n     * Requirements:\n     *\n     * - `to` cannot be the zero address.\n     * - the caller must have a balance of at least `value`.\n     */\n    function transfer(address to, uint256 value) public virtual returns (bool) {\n        address owner = _msgSender();\n        _transfer(owner, to, value);\n        return true;\n    }\n\n    /**\n     * @dev See {IERC20-allowance}.\n     */\n    function allowance(address owner, address spender) public view virtual returns (uint256) {\n        return _allowances[owner][spender];\n    }\n\n    /**\n     * @dev See {IERC20-approve}.\n     *\n     * NOTE: If `value` is the maximum `uint256`, the allowance is not updated on\n     * `transferFrom`. This is semantically equivalent to an infinite approval.\n     *\n     * Requirements:\n     *\n     * - `spender` cannot be the zero address.\n     */\n    function approve(address spender, uint256 value) public virtual returns (bool) {\n        address owner = _msgSender();\n        _approve(owner, spender, value);\n        return true;\n    }\n\n    /**\n     * @dev See {IERC20-transferFrom}.\n     *\n     * Emits an {Approval} event indicating the updated allowance. This is not\n     * required by the EIP. See the note at the beginning of {ERC20}.\n     *\n     * NOTE: Does not update the allowance if the current allowance\n     * is the maximum `uint256`.\n     *\n     * Requirements:\n     *\n     * - `from` and `to` cannot be the zero address.\n     * - `from` must have a balance of at least `value`.\n     * - the caller must have allowance for ``from``'s tokens of at least\n     * `value`.\n     */\n    function transferFrom(address from, address to, uint256 value) public virtual returns (bool) {\n        address spender = _msgSender();\n        _spendAllowance(from, spender, value);\n        _transfer(from, to, value);\n        return true;\n    }\n\n    /**\n     * @dev Moves a `value` amount of tokens from `from` to `to`.\n     *\n     * This internal function is equivalent to {transfer}, and can be used to\n     * e.g. implement automatic token fees, slashing mechanisms, etc.\n     *\n     * Emits a {Transfer} event.\n     *\n     * NOTE: This function is not virtual, {_update} should be overridden instead.\n     */\n    function _transfer(address from, address to, uint256 value) internal {\n        if (from == address(0)) {\n            revert ERC20InvalidSender(address(0));\n        }\n        if (to == address(0)) {\n            revert ERC20InvalidReceiver(address(0));\n        }\n        _update(from, to, value);\n    }\n\n    /**\n     * @dev Transfers a `value` amount of tokens from `from` to `to`, or alternatively mints (or burns) if `from`\n     * (or `to`) is the zero address. All customizations to transfers, mints, and burns should be done by overriding\n     * this function.\n     *\n     * Emits a {Transfer} event.\n     */\n    function _update(address from, address to, uint256 value) internal virtual {\n        if (from == address(0)) {\n            // Overflow check required: The rest of the code assumes that totalSupply never overflows\n            _totalSupply += value;\n        } else {\n            uint256 fromBalance = _balances[from];\n            if (fromBalance < value) {\n                revert ERC20InsufficientBalance(from, fromBalance, value);\n            }\n            unchecked {\n                // Overflow not possible: value <= fromBalance <= totalSupply.\n                _balances[from] = fromBalance - value;\n            }\n        }\n\n        if (to == address(0)) {\n            unchecked {\n                // Overflow not possible: value <= totalSupply or value <= fromBalance <= totalSupply.\n                _totalSupply -= value;\n            }\n        } else {\n            unchecked {\n                // Overflow not possible: balance + value is at most totalSupply, which we know fits into a uint256.\n                _balances[to] += value;\n            }\n        }\n\n        emit Transfer(from, to, value);\n    }\n\n    /**\n     * @dev Creates a `value` amount of tokens and assigns them to `account`, by transferring it from address(0).\n     * Relies on the `_update` mechanism\n     *\n     * Emits a {Transfer} event with `from` set to the zero address.\n     *\n     * NOTE: This function is not virtual, {_update} should be overridden instead.\n     */\n    function _mint(address account, uint256 value) internal {\n        if (account == address(0)) {\n            revert ERC20InvalidReceiver(address(0));\n        }\n        _update(address(0), account, value);\n    }\n\n    /**\n     * @dev Destroys a `value` amount of tokens from `account`, lowering the total supply.\n     * Relies on the `_update` mechanism.\n     *\n     * Emits a {Transfer} event with `to` set to the zero address.\n     *\n     * NOTE: This function is not virtual, {_update} should be overridden instead\n     */\n    function _burn(address account, uint256 value) internal {\n        if (account == address(0)) {\n            revert ERC20InvalidSender(address(0));\n        }\n        _update(account, address(0), value);\n    }\n\n    /**\n     * @dev Sets `value` as the allowance of `spender` over the `owner` s tokens.\n     *\n     * This internal function is equivalent to `approve`, and can be used to\n     * e.g. set automatic allowances for certain subsystems, etc.\n     *\n     * Emits an {Approval} event.\n     *\n     * Requirements:\n     *\n     * - `owner` cannot be the zero address.\n     * - `spender` cannot be the zero address.\n     *\n     * Overrides to this logic should be done to the variant with an additional `bool emitEvent` argument.\n     */\n    function _approve(address owner, address spender, uint256 value) internal {\n        _approve(owner, spender, value, true);\n    }\n\n    /**\n     * @dev Variant of {_approve} with an optional flag to enable or disable the {Approval} event.\n     *\n     * By default (when calling {_approve}) the flag is set to true. On the other hand, approval changes made by\n     * `_spendAllowance` during the `transferFrom` operation set the flag to false. This saves gas by not emitting any\n     * `Approval` event during `transferFrom` operations.\n     *\n     * Anyone who wishes to continue emitting `Approval` events on the`transferFrom` operation can force the flag to\n     * true using the following override:\n     * ```\n     * function _approve(address owner, address spender, uint256 value, bool) internal virtual override {\n     *     super._approve(owner, spender, value, true);\n     * }\n     * ```\n     *\n     * Requirements are the same as {_approve}.\n     */\n    function _approve(address owner, address spender, uint256 value, bool emitEvent) internal virtual {\n        if (owner == address(0)) {\n            revert ERC20InvalidApprover(address(0));\n        }\n        if (spender == address(0)) {\n            revert ERC20InvalidSpender(address(0));\n        }\n        _allowances[owner][spender] = value;\n        if (emitEvent) {\n            emit Approval(owner, spender, value);\n        }\n    }\n\n    /**\n     * @dev Updates `owner` s allowance for `spender` based on spent `value`.\n     *\n     * Does not update the allowance value in case of infinite allowance.\n     * Revert if not enough allowance is available.\n     *\n     * Does not emit an {Approval} event.\n     */\n    function _spendAllowance(address owner, address spender, uint256 value) internal virtual {\n        uint256 currentAllowance = allowance(owner, spender);\n        if (currentAllowance != type(uint256).max) {\n            if (currentAllowance < value) {\n                revert ERC20InsufficientAllowance(spender, currentAllowance, value);\n            }\n            unchecked {\n                _approve(owner, spender, currentAllowance - value, false);\n            }\n        }\n    }\n}\n"},"@openzeppelin/contracts/token/ERC20/IERC20.sol":{"content":"// SPDX-License-Identifier: MIT\n// OpenZeppelin Contracts (last updated v5.0.0) (token/ERC20/IERC20.sol)\n\npragma solidity ^0.8.20;\n\n/**\n * @dev Interface of the ERC20 standard as defined in the EIP.\n */\ninterface IERC20 {\n    /**\n     * @dev Emitted when `value` tokens are moved from one account (`from`) to\n     * another (`to`).\n     *\n     * Note that `value` may be zero.\n     */\n    event Transfer(address indexed from, address indexed to, uint256 value);\n\n    /**\n     * @dev Emitted when the allowance of a `spender` for an `owner` is set by\n     * a call to {approve}. `value` is the new allowance.\n     */\n    event Approval(address indexed owner, address indexed spender, uint256 value);\n\n    /**\n     * @dev Returns the value of tokens in existence.\n     */\n    function totalSupply() external view returns (uint256);\n\n    /**\n     * @dev Returns the value of tokens owned by `account`.\n     */\n    function balanceOf(address account) external view returns (uint256);\n\n    /**\n     * @dev Moves a `value` amount of tokens from the caller's account to `to`.\n     *\n     * Returns a boolean value indicating whether the operation succeeded.\n     *\n     * Emits a {Transfer} event.\n     */\n    function transfer(address to, uint256 value) external returns (bool);\n\n    /**\n     * @dev Returns the remaining number of tokens that `spender` will be\n     * allowed to spend on behalf of `owner` through {transferFrom}. This is\n     * zero by default.\n     *\n     * This value changes when {approve} or {transferFrom} are called.\n     */\n    function allowance(address owner, address spender) external view returns (uint256);\n\n    /**\n     * @dev Sets a `value` amount of tokens as the allowance of `spender` over the\n     * caller's tokens.\n     *\n     * Returns a boolean value indicating whether the operation succeeded.\n     *\n     * IMPORTANT: Beware that changing an allowance with this method brings the risk\n     * that someone may use both the old and the new allowance by unfortunate\n     * transaction ordering. One possible solution to mitigate this race\n     * condition is to first reduce the spender's allowance to 0 and set the\n     * desired value afterwards:\n     * https://github.com/ethereum/EIPs/issues/20#issuecomment-263524729\n     *\n     * Emits an {Approval} event.\n     */\n    function approve(address spender, uint256 value) external returns (bool);\n\n    /**\n     * @dev Moves a `value` amount of tokens from `from` to `to` using the\n     * allowance mechanism. `value` is then deducted from the caller's\n     * allowance.\n     *\n     * Returns a boolean value indicating whether the operation succeeded.\n     *\n     * Emits a {Transfer} event.\n     */\n    function transferFrom(address from, address to, uint256 value) external returns (bool);\n}\n"},"@openzeppelin/contracts/token/ERC20/extensions/IERC20Metadata.sol":{"content":"// SPDX-License-Identifier: MIT\n// OpenZeppelin Contracts (last updated v5.0.0) (token/ERC20/extensions/IERC20Metadata.sol)\n\npragma solidity ^0.8.20;\n\nimport {IERC20} from \"../IERC20.sol\";\n\n/**\n * @dev Interface for the optional metadata functions from the ERC20 standard.\n */\ninterface IERC20Metadata is IERC20 {\n    /**\n     * @dev Returns the name of the token.\n     */\n    function name() external view returns (string memory);\n\n    /**\n     * @dev Returns the symbol of the token.\n     */\n    function symbol() external view returns (string memory);\n\n    /**\n     * @dev Returns the decimals places of the token.\n     */\n    function decimals() external view returns (uint8);\n}\n"},"@openzeppelin/contracts/utils/Context.sol":{"content":"// SPDX-License-Identifier: MIT\n// OpenZeppelin Contracts (last updated v5.0.1) (utils/Context.sol)\n\npragma solidity ^0.8.20;\n\n/**\n * @dev Provides information about the current execution context, including the\n * sender of the transaction and its data. While these are generally available\n * via msg.sender and msg.data, they should not be accessed in such a direct\n * manner, since when dealing with meta-transactions the account sending and\n * paying for execution may not be the actual sender (as far as an application\n * is concerned).\n *\n * This contract is only required for intermediate, library-like contracts.\n */\nabstract contract Context {\n    function _msgSender() internal view virtual returns (address) {\n        return msg.sender;\n    }\n\n    function _msgData() internal view virtual returns (bytes calldata) {\n        return msg.data;\n    }\n\n    function _contextSuffixLength() internal view virtual returns (uint256) {\n        return 0;\n    }\n}\n"},"@openzeppelin/contracts/interfaces/draft-IERC6093.sol":{"content":"// SPDX-License-Identifier: MIT\n// OpenZeppelin Contracts (last updated v5.0.0) (interfaces/draft-IERC6093.sol)\npragma solidity ^0.8.20;\n\n/**\n * @dev Standard ERC20 Errors\n * Interface of the https://eips.ethereum.org/EIPS/eip-6093[ERC-6093] custom errors for ERC20 tokens.\n */\ninterface IERC20Errors {\n    /**\n     * @dev Indicates an error related to the current `balance` of a `sender`. Used in transfers.\n     * @param sender Address whose tokens are being transferred.\n     * @param balance Current balance for the interacting account.\n     * @param needed Minimum amount required to perform a transfer.\n     */\n    error ERC20InsufficientBalance(address sender, uint256 balance, uint256 needed);\n\n    /**\n     * @dev Indicates a failure with the token `sender`. Used in transfers.\n     * @param sender Address whose tokens are being transferred.\n     */\n    error ERC20InvalidSender(address sender);\n\n    /**\n     * @dev Indicates a failure with the token `receiver`. Used in transfers.\n     * @param receiver Address to which tokens are being transferred.\n     */\n    error ERC20InvalidReceiver(address receiver);\n\n    /**\n     * @dev Indicates a failure with the `spender`’s `allowance`. Used in transfers.\n     * @param spender Address that may be allowed to operate on tokens without being their owner.\n     * @param allowance Amount of tokens a `spender` is allowed to operate with.\n     * @param needed Minimum amount required to perform a transfer.\n     */\n    error ERC20InsufficientAllowance(address spender, uint256 allowance, uint256 needed);\n\n    /**\n     * @dev Indicates a failure with the `approver` of a token to be approved. Used in approvals.\n     * @param approver Address initiating an approval operation.\n     */\n    error ERC20InvalidApprover(address approver);\n\n    /**\n     * @dev Indicates a failure with the `spender` to be approved. Used in approvals.\n     * @param spender Address that may be allowed to operate on tokens without being their owner.\n     */\n    error ERC20InvalidSpender(address spender);\n}\n\n/**\n * @dev Standard ERC721 Errors\n * Interface of the https://eips.ethereum.org/EIPS/eip-6093[ERC-6093] custom errors for ERC721 tokens.\n */\ninterface IERC721Errors {\n    /**\n     * @dev Indicates that an address can't be an owner. For example, `address(0)` is a forbidden owner in EIP-20.\n     * Used in balance queries.\n     * @param owner Address of the current owner of a token.\n     */\n    error ERC721InvalidOwner(address owner);\n\n    /**\n     * @dev Indicates a `tokenId` whose `owner` is the zero address.\n     * @param tokenId Identifier number of a token.\n     */\n    error ERC721NonexistentToken(uint256 tokenId);\n\n    /**\n     * @dev Indicates an error related to the ownership over a particular token. Used in transfers.\n     * @param sender Address whose tokens are being transferred.\n     * @param tokenId Identifier number of a token.\n     * @param owner Address of the current owner of a token.\n     */\n    error ERC721IncorrectOwner(address sender, uint256 tokenId, address owner);\n\n    /**\n     * @dev Indicates a failure with the token `sender`. Used in transfers.\n     * @param sender Address whose tokens are being transferred.\n     */\n    error ERC721InvalidSender(address sender);\n\n    /**\n     * @dev Indicates a failure with the token `receiver`. Used in transfers.\n     * @param receiver Address to which tokens are being transferred.\n     */\n    error ERC721InvalidReceiver(address receiver);\n\n    /**\n     * @dev Indicates a failure with the `operator`’s approval. Used in transfers.\n     * @param operator Address that may be allowed to operate on tokens without being their owner.\n     * @param tokenId Identifier number of a token.\n     */\n    error ERC721InsufficientApproval(address operator, uint256 tokenId);\n\n    /**\n     * @dev Indicates a failure with the `approver` of a token to be approved. Used in approvals.\n     * @param approver Address initiating an approval operation.\n     */\n    error ERC721InvalidApprover(address approver);\n\n    /**\n     * @dev Indicates a failure with the `operator` to be approved. Used in approvals.\n     * @param operator Address that may be allowed to operate on tokens without being their owner.\n     */\n    error ERC721InvalidOperator(address operator);\n}\n\n/**\n * @dev Standard ERC1155 Errors\n * Interface of the https://eips.ethereum.org/EIPS/eip-6093[ERC-6093] custom errors for ERC1155 tokens.\n */\ninterface IERC1155Errors {\n    /**\n     * @dev Indicates an error related to the current `balance` of a `sender`. Used in transfers.\n     * @param sender Address whose tokens are being transferred.\n     * @param balance Current balance for the interacting account.\n     * @param needed Minimum amount required to perform a transfer.\n     * @param tokenId Identifier number of a token.\n     */\n    error ERC1155InsufficientBalance(address sender, uint256 balance, uint256 needed, uint256 tokenId);\n\n    /**\n     * @dev Indicates a failure with the token `sender`. Used in transfers.\n     * @param sender Address whose tokens are being transferred.\n     */\n    error ERC1155InvalidSender(address sender);\n\n    /**\n     * @dev Indicates a failure with the token `receiver`. Used in transfers.\n     * @param receiver Address to which tokens are being transferred.\n     */\n    error ERC1155InvalidReceiver(address receiver);\n\n    /**\n     * @dev Indicates a failure with the `operator`’s approval. Used in transfers.\n     * @param operator Address that may be allowed to operate on tokens without being their owner.\n     * @param owner Address of the current owner of a token.\n     */\n    error ERC1155MissingApprovalForAll(address operator, address owner);\n\n    /**\n     * @dev Indicates a failure with the `approver` of a token to be approved. Used in approvals.\n     * @param approver Address initiating an approval operation.\n     */\n    error ERC1155InvalidApprover(address approver);\n\n    /**\n     * @dev Indicates a failure with the `operator` to be approved. Used in approvals.\n     * @param operator Address that may be allowed to operate on tokens without being their owner.\n     */\n    error ERC1155InvalidOperator(address operator);\n\n    /**\n     * @dev Indicates an array length mismatch between ids and values in a safeBatchTransferFrom operation.\n     * Used in batch transfers.\n     * @param idsLength Length of the array of token identifiers\n     * @param valuesLength Length of the array of token amounts\n     */\n    error ERC1155InvalidArrayLength(uint256 idsLength, uint256 valuesLength);\n}\n"}},"settings":{"optimizer":{"enabled":true,"runs":200},"evmVersion":"paris","outputSelection":{"*":{"*":["abi","evm.bytecode","evm.deployedBytecode","metadata"]}}}};
function downloadVerifyInput(){
 const blob=new Blob([JSON.stringify(VERIFY_INPUT,null,1)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='OpenHelixToken-standard-input.json';document.body.appendChild(a);a.click();
 setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);toast('Verification file downloaded');
}
function ctorArgs(t){
 try{return ethers.AbiCoder.defaultAbiCoder().encode(['string','string','uint8','uint256','address','bool','bool'],[t.name,t.symbol,t.decimals,ethers.parseUnits(String(t.supply0||t.supply),t.decimals),t.owner,!!t.mintable,!!t.burnable]).slice(2)}catch(e){return''}
}

/* ---------------- automatic verification (server: /api/verify) ---------------- */
const canAutoVerify=()=>/^https?:$/.test(location.protocol);
async function vPost(body){const r=await fetch('/api/verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json().catch(()=>null);if(!j)throw new Error('Verification service unavailable');return j}
// Submits, waits for the explorer to index the contract, then polls. onStep(text) reports progress.
async function autoVerify(t,onStep=()=>{}){
 if(!canAutoVerify())throw new Error('Automatic verification works on the hosted site only.');
 let sub=null;
 for(let i=0;i<8;i++){
  onStep(i?'Waiting for the explorer to index the contract…':'Submitting source code…');
  sub=await vPost({mode:'submit',chainid:t.chain,address:t.addr,txHash:t.tx||undefined});
  if(sub.ok)break;
  if(!/not found yet|unable to locate|no bytecode|does not have|try again/i.test(sub.error||''))throw new Error(sub.error||'Verification failed');
  await new Promise(r=>setTimeout(r,8000));
 }
 if(!sub||!sub.ok)throw new Error((sub&&sub.error)||'Verification failed');
 if(sub.already)return sub.provider;
 for(let i=0;i<30;i++){
  onStep('Explorer is compiling and checking the code…');
  await new Promise(r=>setTimeout(r,4000));
  const s=await vPost({mode:'status',provider:sub.provider,chainid:t.chain,id:sub.id});
  if(s.ok)return sub.provider;
  if(s.status!=='pending')throw new Error(s.error||'Verification failed');
 }
 throw new Error('Still processing. Check the explorer in a few minutes.');
}
function markVerified(t,prov){const rec=S.tokens.find(x=>key(x)===key(t));if(rec){rec.verified=prov;save()}t.verified=prov}

/* ---------------- networks ---------------- */
const NETS=[
 {id:56,name:'BNB Chain',short:'BNB',sym:'BNB',color:'#e0a313',rpc:'https://bsc-dataseed.bnbchain.org',exp:'https://bscscan.com',dex:'PancakeSwap',dexUrl:a=>`https://pancakeswap.finance/v2/add/BNB/${a}?chain=bsc`},
 {id:1,name:'Ethereum',short:'ETH',sym:'ETH',color:'#627eea',rpc:'https://ethereum-rpc.publicnode.com',exp:'https://etherscan.io',dex:'Uniswap',dexUrl:a=>`https://app.uniswap.org/positions/create/v2?currencyA=NATIVE&currencyB=${a}&chain=ethereum`},
 {id:8453,name:'Base',short:'BASE',sym:'ETH',color:'#0052ff',rpc:'https://mainnet.base.org',exp:'https://basescan.org',dex:'Uniswap',dexUrl:a=>`https://app.uniswap.org/positions/create/v2?currencyA=NATIVE&currencyB=${a}&chain=base`},
 {id:42161,name:'Arbitrum',short:'ARB',sym:'ETH',color:'#28a0f0',rpc:'https://arb1.arbitrum.io/rpc',exp:'https://arbiscan.io',dex:'Uniswap',dexUrl:a=>`https://app.uniswap.org/positions/create/v2?currencyA=NATIVE&currencyB=${a}&chain=arbitrum`},
 {id:10,name:'Optimism',short:'OP',sym:'ETH',color:'#ff0420',rpc:'https://mainnet.optimism.io',exp:'https://optimistic.etherscan.io',dex:'Uniswap',dexUrl:a=>`https://app.uniswap.org/positions/create/v2?currencyA=NATIVE&currencyB=${a}&chain=optimism`},
 {id:137,name:'Polygon',short:'POL',sym:'POL',color:'#8247e5',rpc:'https://polygon-rpc.com',exp:'https://polygonscan.com',dex:'Uniswap',dexUrl:a=>`https://app.uniswap.org/positions/create/v2?currencyA=NATIVE&currencyB=${a}&chain=polygon`},
 {id:43114,name:'Avalanche',short:'AVAX',sym:'AVAX',color:'#e84142',rpc:'https://api.avax.network/ext/bc/C/rpc',exp:'https://snowtrace.io',dex:'LFJ',dexUrl:a=>`https://lfj.gg/avalanche/pool`},
 {id:97,name:'BNB Testnet',short:'tBNB',sym:'tBNB',color:'#9a8a5a',rpc:'https://bsc-testnet-dataseed.bnbchain.org',exp:'https://testnet.bscscan.com',dex:'PancakeSwap',dexUrl:a=>`https://pancakeswap.finance/v2/add/BNB/${a}?chain=bscTestnet`,test:true,faucet:'https://www.bnbchain.org/en/testnet-faucet'},
 {id:11155111,name:'Sepolia',short:'SEP',sym:'ETH',color:'#7a86b8',rpc:'https://ethereum-sepolia-rpc.publicnode.com',exp:'https://sepolia.etherscan.io',dex:'Uniswap',dexUrl:a=>`https://app.uniswap.org/positions/create/v2?currencyA=NATIVE&currencyB=${a}&chain=sepolia`,test:true,faucet:'https://cloud.google.com/application/web3/faucet/ethereum/sepolia'},
 {id:84532,name:'Base Sepolia',short:'BSEP',sym:'ETH',color:'#5a7ad8',rpc:'https://sepolia.base.org',exp:'https://sepolia.basescan.org',dex:'Uniswap',dexUrl:a=>`https://app.uniswap.org/positions/create/v2?currencyA=NATIVE&currencyB=${a}&chain=base_sepolia`,test:true,faucet:'https://docs.base.org/chain/network-faucets'}
];
const net=id=>NETS.find(n=>n.id===+id);
const LOCKERS=[['UNCX Network','https://app.uncx.network/lockers'],['Team Finance','https://www.team.finance/'],['PinkLock','https://www.pinksale.finance/pinklock']];

/* ---------------- state ---------------- */
let S={tokens:[],showTest:false};
try{const s=JSON.parse(localStorage.getItem('ohx-studio-v2'));if(s&&Array.isArray(s.tokens))S=Object.assign(S,s)}catch(e){}
const save=()=>{try{localStorage.setItem('ohx-studio-v2',JSON.stringify(S))}catch(e){}};
const W={eth:null,info:null,addr:null,chain:null};
const F={chain:56,name:'',symbol:'',supply:'1000000000',decimals:'18',mintable:false,burnable:true,touched:{}};
let selected=null, liqSel=null;

/* ---------------- helpers ---------------- */
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const short=a=>a?a.slice(0,6)+'…'+a.slice(-4):'';
function group(intStr){return intStr.replace(/\B(?=(\d{3})+(?!\d))/g,',')}
function fmtUnits(v,dec,max=4){const s=ethers.formatUnits(v,dec);let[i,f='']=s.split('.');f=f.slice(0,max).replace(/0+$/,'');return group(i)+(f?'.'+f:'')}
function compact(numStr){const n=Number(numStr);if(!isFinite(n))return numStr;const u=[[1e12,'T'],[1e9,'B'],[1e6,'M'],[1e3,'K']];for(const[d,l]of u)if(n>=d)return(n/d).toFixed(2).replace(/\.?0+$/,'')+l;return String(Number(n.toPrecision(6)))}
function toast(m,err){const t=document.createElement('div');t.className='toast'+(err?' err':'');t.textContent=m;$('#toasts').appendChild(t);setTimeout(()=>t.remove(),4200)}
function copy(t){const f=()=>toast('Copy blocked. Select the text and copy it manually.',1);try{navigator.clipboard.writeText(t).then(()=>toast('Copied'),f)}catch(e){f()}}
function errMsg(e){if(!e)return'Unknown error';if(e.code==='ACTION_REJECTED'||e.code===4001||e?.info?.error?.code===4001)return'You rejected the request in your wallet.';const m=e.shortMessage||e?.info?.error?.message||e.message||String(e);if(/insufficient funds/i.test(m))return'Not enough '+(net(W.chain)?.sym||'gas')+' in your wallet to pay the network fee.';return m.length>180?m.slice(0,180)+'…':m}
const ICON={
 warn:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.5"/></svg>',
 info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
 ok:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 copy:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/></svg>',
 ext:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/></svg>',
 x:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};
const note=(k,html)=>`<div class="note ${k}">${ICON[k==='bad'?'warn':k]}<div>${html}</div></div>`;
const extLink=(href,label,cls='btn sm')=>`<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${label} ${ICON.ext}</a>`;
const netIc=n=>`<span class="ic" style="background:${n.color}">${esc(n.short.slice(0,2))}</span>`;

/* ---------------- wallet ---------------- */
const providers=[];
addEventListener('eip6963:announceProvider',e=>{const d=e.detail;if(d&&d.info&&!providers.find(p=>p.info.uuid===d.info.uuid))providers.push(d)});
try{dispatchEvent(new Event('eip6963:requestProvider'))}catch(e){}
function bp(){return new ethers.BrowserProvider(W.eth,'any')}
const bound=new WeakSet();
function bindEvents(eth){
 // Bind once per provider; handlers ignore events from a provider that is no longer the active one.
 if(!eth||!eth.on||bound.has(eth))return;bound.add(eth);
 eth.on('accountsChanged',a=>{if(W.eth!==eth)return;const was=W.addr;W.addr=a&&a[0]?ethers.getAddress(a[0]):null;if(W.addr!==was)endReview('The account in your wallet changed, so the review was closed. Check the details again.');if(!W.addr){W.eth=null;W.info=null;forgetWallet()}render()});
 eth.on('chainChanged',c=>{if(W.eth!==eth)return;W.chain=parseInt(c,16);if(reviewing&&reviewing.ready&&W.chain!==reviewing.chain)endReview('The network in your wallet changed, so the review was closed. Check the details again.');render()});
}
let reviewing=null; // the open review window, if any
function endReview(why){if(!reviewing)return;reviewing=null;closeModal();toast(why,1)}
const rememberWallet=info=>{try{localStorage.setItem('ohx-wallet',(info&&(info.rdns||info.uuid))||'legacy')}catch(e){}};
const forgetWallet=()=>{try{localStorage.removeItem('ohx-wallet')}catch(e){}};
async function connectWith(p){
 try{
  const acc=await p.provider.request({method:'eth_requestAccounts'});
  if(!acc||!acc[0])throw new Error('The wallet returned no account. Unlock it and try again.');
  W.eth=p.provider;W.info=p.info;W.addr=ethers.getAddress(acc[0]);W.chain=parseInt(await W.eth.request({method:'eth_chainId'}),16);
  bindEvents(W.eth);rememberWallet(p.info);closeModal();render();toast('Connected '+short(W.addr));
  window.ohTrack&&ohTrack('wallet_connected',{chain_id:W.chain,wallet_name:(p.info&&p.info.name)||'unknown'});
 }catch(e){toast(errMsg(e),1)}
}
function connect(){
 const list=providers.slice();
 if(!list.length&&window.ethereum)list.push({info:{name:window.ethereum.isMetaMask?'MetaMask':'Browser wallet',icon:'',uuid:'legacy'},provider:window.ethereum});
 if(!list.length){
  modal('Connect a wallet',`${note('warn','<b>No wallet found in this browser view.</b> Install MetaMask, Rabby, Trust Wallet or Coinbase Wallet, then reload. On a phone, open your OpenHelix site inside your wallet app\'s built-in browser.')}
   <p class="muted" style="font-size:13px">Wallet extensions cannot reach pages shown inside a preview frame. If you are viewing this inside Claude, open the hosted version of the site instead.</p>`);
  return;
 }
 if(list.length===1)return connectWith(list[0]);
 modal('Connect a wallet',`<div class="wl">${list.map((p,i)=>`<button data-p="${i}">${p.info.icon?`<img src="${esc(p.info.icon)}" alt="">`:'<span class="av">W</span>'}<span><b>${esc(p.info.name)}</b></span></button>`).join('')}</div><p class="faint" style="font-size:12.5px">OpenHelix never asks for your seed phrase or private key.</p>`,m=>{
  m.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>connectWith(list[+b.dataset.p]));
 });
}
async function ensureChain(id){
 const cur=parseInt(await W.eth.request({method:'eth_chainId'}),16);if(cur===id)return;
 const hex='0x'+id.toString(16),n=net(id);
 try{await W.eth.request({method:'wallet_switchEthereumChain',params:[{chainId:hex}]})}
 catch(e){
  const code=e.code??e?.data?.originalError?.code;
  if(code===4902||/unrecognized|not been added|unknown chain/i.test(e.message||'')){
   await W.eth.request({method:'wallet_addEthereumChain',params:[{chainId:hex,chainName:n.name,nativeCurrency:{name:n.sym,symbol:n.sym,decimals:18},rpcUrls:[n.rpc],blockExplorerUrls:[n.exp]}]});
  }else throw e;
 }
 // Some wallets add a network without moving to it, so ask where the wallet really is.
 let now=await liveChain();
 if(now!==id){try{await W.eth.request({method:'wallet_switchEthereumChain',params:[{chainId:hex}]})}catch(e){if(e.code===4001)throw e}now=await liveChain()}
 W.chain=now;
 if(now!==id)throw new Error('Your wallet is still on '+(net(now)?.name||'another network')+'. Switch it to '+n.name+' and try again.');
}
async function liveChain(){return parseInt(await W.eth.request({method:'eth_chainId'}),16)}
// Last check before the wallet opens: same network and same account as the page shows.
async function checkWallet(chain,addr){
 if(!W.eth)throw new Error('Connect your wallet first.');
 const c=await liveChain();if(c!==chain)throw new Error('Your wallet is on '+(net(c)?.name||'another network')+', not '+(net(chain)?.name||'the network shown')+'. Nothing was sent.');
 const a=await W.eth.request({method:'eth_accounts'});
 if(!a||!a[0]||ethers.getAddress(a[0])!==addr)throw new Error('The account in your wallet changed. Nothing was sent. Check the details and try again.');
}
function walletMenu(){
 const n=net(W.chain);
 modal('Wallet',`<div class="sum"><dl><dt>Wallet</dt><dd>${esc(W.info?.name||'Wallet')}</dd><dt>Address</dt><dd class="mono">${short(W.addr)} <button class="btn ghost sm" id="cpw" aria-label="Copy address">${ICON.copy}</button></dd><dt>Network</dt><dd>${n?esc(n.name):'Unsupported ('+W.chain+')'}</dd><dt>Balance</dt><dd class="mono" id="wbal">…</dd></dl></div>
  ${n?extLink(n.exp+'/address/'+W.addr,'View on explorer','btn'):''}<button class="btn" id="disc">Disconnect</button>`,async()=>{
  $('#cpw').onclick=()=>copy(W.addr);
  $('#disc').onclick=()=>{W.eth=null;W.addr=null;W.info=null;forgetWallet();closeModal();render();toast('Disconnected')};
  try{const b=await bp().getBalance(W.addr);$('#wbal').textContent=fmtUnits(b,18)+' '+(n?n.sym:'')}catch(e){$('#wbal').textContent='—'}
 });
}

/* ---------------- modal ---------------- */
function modal(title,body,mount,{dismiss=true}={}){
 $('#mroot').innerHTML=`<div class="scrim" id="scrim"><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="mh"><h2>${esc(title)}</h2>${dismiss?`<button class="btn ghost sm" id="mx" aria-label="Close">${ICON.x}</button>`:''}</div><div class="mb" id="mb">${body}</div></div></div>`;
 if(dismiss){$('#mx').onclick=closeModal;$('#scrim').onclick=e=>{if(e.target.id==='scrim')closeModal()}}
 mount&&mount($('#mb'));
}
function closeModal(){reviewing=null;$('#mroot').innerHTML=''}
addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#mx'))closeModal()});

/* ---------------- shell ---------------- */
const TABS=[['create','Create token'],['tokens','My tokens'],['liquidity','Liquidity'],['roadmap','Roadmap'],['help','Help']];
const TICON={
 create:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 2v20M12 2c-3 2-3 5 0 7s3 5 0 7M12 2c3 2 3 5 0 7s-3 5 0 7"/></svg>',
 tokens:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
 liquidity:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3c4 5 6 8 6 11a6 6 0 11-12 0c0-3 2-6 6-11z"/></svg>',
 roadmap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l5-5 4 3 8-8"/><path d="M16 7h4v4"/></svg>',
 help:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1.1-1.5 2.2M12 17v.5" stroke-linecap="round"/></svg>'
};
const TGRP={create:'Launch',tokens:'Launch',liquidity:'Launch',roadmap:'Learn',help:'Learn'};
const TSHORT={create:'Create',tokens:'Tokens',liquidity:'Liquidity',roadmap:'Roadmap',help:'Help'};
function renderBar(){
 const cur=current();
 $('#tabs').innerHTML=TABS.map(t=>`<a href="#${t[0]}" class="${cur===t[0]?'on':''}">${TICON[t[0]]}${t[1]}</a>`).join('');
 const b=$('#wBtn');
 if(W.addr){b.className='btn';b.innerHTML=`<span class="dotw" style="width:7px;height:7px;border-radius:50%;background:var(--ok);box-shadow:0 0 8px var(--ok)"></span><span class="mono">${short(W.addr)}</span>`;b.onclick=walletMenu}
 else{b.className='btn primary';b.textContent='Connect wallet';b.onclick=connect}
 const n=net(W.chain);
 $('#netChip').innerHTML=W.addr?(n?`<span class="chip netchip"><span class="d"></span>${esc(n.name)}</span>`:`<span class="chip warn netchip"><span class="d"></span>Unsupported network</span>`):'';
}
function current(){const h=(location.hash||'').slice(1);return TABS.some(t=>t[0]===h)?h:'create'}
function render(){renderBar();const p=current();$('#page').innerHTML=`<div class="page">${VIEWS[p]()}</div>`;MOUNTS[p]&&MOUNTS[p]()}
addEventListener('hashchange',()=>{render();scrollTo(0,0)});

/* ---------------- CREATE ---------------- */
function validate(){
 const e={};
 if(!F.name.trim())e.name='Enter a name.';else if(F.name.length>40)e.name='Keep it under 40 characters.';
 if(!/^[A-Z0-9]{2,11}$/.test(F.symbol))e.symbol='2 to 11 letters or numbers. Wallets cut off longer symbols.';
 if(!/^\d+$/.test(F.supply)||BigInt(F.supply||'0')===0n)e.supply='Enter a whole number above zero.';
 else if(BigInt(F.supply)>10n**15n)e.supply='Maximum is 1,000,000,000,000,000.';
 return e;
}
const VIEWS={},MOUNTS={};
VIEWS.create=()=>{
 const nets=NETS.filter(n=>S.showTest||!n.test||n.id===F.chain);
 const n=net(F.chain),e=validate(),t=F.touched;
 const errFor=k=>t[k]&&e[k]?`<span class="err">${e[k]}</span>`:'';
 return `
 <div class="phead"><div><h1>Create a token</h1><p>Deploy a standard ERC-20 token from your own wallet. You pay only the network fee, and you own the contract from the first block.</p></div></div>
 <div class="split">
  <div class="card">
   <div class="card-h"><h2>Network</h2><button class="linkbtn" id="tgTest">${S.showTest?'Hide testnets':'Show testnets'}</button></div>
   <div class="card-b"><div class="nets">${nets.map(x=>`<button class="net ${x.id===F.chain?'on':''}" data-net="${x.id}">${netIc(x)}<span><b>${esc(x.name)}</b><small>${x.test?'Testnet · free':'Mainnet · '+esc(x.sym)}</small></span></button>`).join('')}</div>
    ${n.test?note('info',`Testnet tokens have no value. Get free ${esc(n.sym)} from the <a href="${esc(n.faucet)}" target="_blank" rel="noopener">faucet</a>.`):''}
   </div>
   <div class="card-h" style="border-top:1px solid var(--line)"><h2>Token details</h2></div>
   <div class="card-b">
    <div class="row-3-1">
     <div class="field"><label for="fName">Name</label><input class="inp ${t.name&&e.name?'bad':''}" id="fName" maxlength="40" placeholder="Warri Harbor" value="${esc(F.name)}" autocomplete="off">${errFor('name')}</div>
     <div class="field"><label for="fSym">Symbol</label><input class="inp mono ${t.symbol&&e.symbol?'bad':''}" id="fSym" maxlength="11" placeholder="WHB" value="${esc(F.symbol)}" autocomplete="off">${errFor('symbol')}</div>
    </div>
    <div class="row-3-1">
     <div class="field"><label for="fSup">Total supply</label><input class="inp mono ${t.supply&&e.supply?'bad':''}" id="fSup" inputmode="numeric" value="${esc(F.supply)}" autocomplete="off"><span class="hint" id="supHint">${/^\d+$/.test(F.supply)?group(F.supply)+' tokens, all sent to your wallet':''}</span>${errFor('supply')}</div>
     <div class="field"><label for="fDec">Decimals</label><select class="inp" id="fDec">${['18','9','8','6'].map(d=>`<option ${F.decimals===d?'selected':''}>${d}</option>`).join('')}</select><span class="hint">18 is standard</span></div>
    </div>
   </div>
   <div class="card-h" style="border-top:1px solid var(--line)"><h2>Permissions</h2><p>Fixed at deploy. They cannot be changed later.</p></div>
   <div class="card-b">
    <label class="opt"><input type="checkbox" id="fMint" ${F.mintable?'checked':''}><div><b>Allow minting more later</b><span>Your wallet becomes the owner and can create new tokens. Buyers treat this as a risk. You can give it up later with “Renounce ownership”.</span></div></label>
    <label class="opt"><input type="checkbox" id="fBurn" ${F.burnable?'checked':''}><div><b>Allow holders to burn</b><span>Anyone can destroy their own tokens to reduce supply. No one can burn tokens they don't hold or weren't approved for.</span></div></label>
   </div>
  </div>

  <div class="sticky">
   <div class="card sum"><div class="card-h"><h2>Summary</h2><span class="badge ${n.test?'':'acc'}">${n.test?'Testnet':'Mainnet'}</span></div>
    <div class="card-b"><dl>
     <dt>Token</dt><dd>${F.name?esc(F.name):'<span class="faint">Name</span>'} <span class="mono faint">${F.symbol?esc(F.symbol):''}</span></dd>
     <dt>Network</dt><dd>${esc(n.name)}</dd>
     <dt>Supply</dt><dd class="mono">${/^\d+$/.test(F.supply)?compact(F.supply):'—'}</dd>
     <dt>Decimals</dt><dd class="mono">${esc(F.decimals)}</dd>
     <dt>Owner</dt><dd>${F.mintable?'Your wallet':'None (fixed supply)'}</dd>
     <dt>Burnable</dt><dd>${F.burnable?'Yes':'No'}</dd>
     <hr>
     <dt>Network fee</dt><dd class="mono feeval">${W.addr?'Estimating…':'<span class="faint">Connect to estimate</span>'}</dd>
     <dt>OpenHelix fee</dt><dd>Free</dd>
    </dl>
    ${W.addr?'':`<button class="btn lg" id="cBtn">Connect wallet</button>`}
    <button class="btn primary lg" id="dBtn" ${Object.keys(e).length||!W.addr?'disabled':''}>Deploy on ${esc(n.name)}</button>
    ${n.test?'':note('warn','Mainnet deployments are permanent and cost real '+esc(n.sym)+'. Try it on a testnet first if this is your first time.')}
    </div></div>
   <div class="card"><div class="card-b" style="gap:8px;font-size:13px">
    <h3>What gets deployed</h3>
    <p class="muted">A standard ERC-20 built on OpenZeppelin Contracts 5.0, compiled with Solidity 0.8.24. Every OpenHelix token runs the same reviewed code. <a href="#help">Read the source</a>.</p>
   </div></div>
  </div>
 </div>`;
};
let feeSeq=0,feeTimer;
async function estimateFee(){
 const els=[...document.querySelectorAll('.feeval')];if(!els.length||!W.addr)return;const my=++feeSeq;
 const put=h=>{if(my===feeSeq)document.querySelectorAll('.feeval').forEach(x=>x.innerHTML=h)};
 if(W.chain!==F.chain){put(`<span class="faint">Switch to ${esc(net(F.chain).name)} to estimate</span>`);return}
 try{
  const p=bp(),f=new ethers.ContractFactory(ABI,BUILD.bytecode),e=validate();
  const args=Object.keys(e).length?['Name','SYM',18,10n**27n,W.addr,F.mintable,F.burnable]:deployArgs();
  const tx=await f.getDeployTransaction(...args);
  const [gas,fd]=await Promise.all([p.estimateGas({...tx,from:W.addr}),p.getFeeData()]);
  const price=fd.gasPrice??fd.maxFeePerGas??0n;
  put('≈ '+fmtUnits(gas*price,18,6)+' '+esc(net(F.chain).sym));
 }catch(err){put('<span class="faint">Unavailable</span>')}
}
function deployArgs(){return[F.name.trim(),F.symbol,+F.decimals,ethers.parseUnits(F.supply,+F.decimals),W.addr,F.mintable,F.burnable]}
MOUNTS.create=()=>{
 const up=(k,el,fn)=>el.addEventListener('input',()=>{F[k]=fn?fn(el):el.value;F.touched[k]=true;refreshCreate(el.id)});
 up('name',$('#fName'));
 up('symbol',$('#fSym'),el=>{const v=el.value.toUpperCase().replace(/[^A-Z0-9]/g,'');el.value=v;return v});
 up('supply',$('#fSup'),el=>{const v=el.value.replace(/[^\d]/g,'').replace(/^0+(?=\d)/,'');el.value=v;return v});
 $('#fDec').onchange=e=>{F.decimals=e.target.value;refreshCreate()};
 $('#fMint').onchange=e=>{F.mintable=e.target.checked;refreshCreate()};
 $('#fBurn').onchange=e=>{F.burnable=e.target.checked;refreshCreate()};
 document.querySelectorAll('[data-net]').forEach(b=>b.onclick=()=>{F.chain=+b.dataset.net;refreshCreate()});
 $('#tgTest').onclick=()=>{S.showTest=!S.showTest;save();refreshCreate()};
 $('#cBtn')&&($('#cBtn').onclick=connect);
 $('#dBtn').onclick=confirmDeploy;
 clearTimeout(feeTimer);feeTimer=setTimeout(estimateFee,450);
};
function refreshCreate(focusId){
 const pos=focusId&&$('#'+focusId)?$('#'+focusId).selectionStart:null;
 render();
 if(focusId){const el=$('#'+focusId);if(el){el.focus();try{el.setSelectionRange(pos,pos)}catch(e){}}}
}
function confirmDeploy(){
 const e=validate();if(Object.keys(e).length){Object.keys(F).forEach(k=>F.touched[k]=true);return render()}
 const n=net(F.chain),snap={...F,addr:W.addr},mine={chain:F.chain,ready:false};
 modal('Review and deploy',`<div class="sum"><dl>
   <dt>Token</dt><dd>${esc(F.name)} <span class="mono">(${esc(F.symbol)})</span></dd>
   <dt>Network</dt><dd>${esc(n.name)}</dd><dt>Supply</dt><dd class="mono">${group(F.supply)}</dd><dt>Decimals</dt><dd class="mono">${esc(F.decimals)}</dd>
   <dt>From and recipient</dt><dd class="mono">${short(W.addr)}</dd><dt>Minting</dt><dd>${F.mintable?'Owner can mint':'Disabled forever'}</dd><dt>Burning</dt><dd>${F.burnable?'Enabled':'Disabled'}</dd>
   <dt>Network fee</dt><dd class="mono feeval">Estimating…</dd></dl></div>
  ${n.test?'':`<label class="opt"><input type="checkbox" id="ack"><div><span>I understand this is a real transaction on ${esc(n.name)} mainnet, the token cannot be deleted, and these settings cannot be changed.</span></div></label>`}
  <button class="btn primary lg" id="go" ${n.test?'':'disabled'}>Confirm in wallet</button>`,()=>{
  const ack=$('#ack');ack&&(ack.onchange=()=>$('#go').disabled=!ack.checked);
  $('#go').onclick=()=>runDeploy(snap);reviewing=mine;
  (async()=>{try{await ensureChain(snap.chain);mine.ready=true;renderBar();estimateFee()}catch(err){document.querySelectorAll('.feeval').forEach(x=>x.textContent='Switch network to estimate')}})();
 });
}
async function runDeploy(snap){
 reviewing=null;const n=net(snap.chain);
 const steps=[['net','Switch wallet to '+n.name],['sign','Confirm the deployment in your wallet'],['mine','Waiting for the network'],['done','Token created']];
 modal('Deploying '+snap.symbol,`<ul class="prog">${steps.map(s=>`<li id="p_${s[0]}"><span class="s"></span><div>${esc(s[1])}<small id="ps_${s[0]}"></small></div></li>`).join('')}</ul><div id="pout"></div>`,null,{dismiss:false});
 const set=(k,st,sub)=>{const li=$('#p_'+k);if(!li)return;li.className=st;if(sub!=null)$('#ps_'+k).innerHTML=sub};
 let cur='net';
 try{
  set('net','run');await ensureChain(snap.chain);set('net','done');renderBar();
  cur='sign';set('sign','run','Check your wallet window');
  await checkWallet(snap.chain,snap.addr);
  const signer=await bp().getSigner(snap.addr);
  const f=new ethers.ContractFactory(ABI,BUILD.bytecode,signer);
  const c=await f.deploy(snap.name.trim(),snap.symbol,+snap.decimals,ethers.parseUnits(snap.supply,+snap.decimals),snap.addr,snap.mintable,snap.burnable,{chainId:snap.chain});
  const tx=c.deploymentTransaction();set('sign','done','');
  cur='mine';set('mine','run',`Transaction <a href="${n.exp}/tx/${tx.hash}" target="_blank" rel="noopener">${short(tx.hash)}</a> submitted`);
  await c.waitForDeployment();const addr=await c.getAddress();
  set('mine','done');set('done','done',`<span class="mono">${addr}</span>`);
  const rec={addr,chain:snap.chain,name:snap.name.trim(),symbol:snap.symbol,decimals:+snap.decimals,supply:snap.supply,supply0:snap.supply,mintable:snap.mintable,burnable:snap.burnable,tx:tx.hash,ts:Date.now(),owner:snap.addr,std:true};
  S.tokens=S.tokens.filter(t=>!(t.addr===addr&&t.chain===snap.chain));S.tokens.unshift(rec);save();
  window.ohTrack&&ohTrack('token_deployed',{chain_id:snap.chain,network:n.name,is_testnet:!!n.test,mintable:!!snap.mintable,burnable:!!snap.burnable});
  F.name='';F.symbol='';F.touched={};
  $('#pout').innerHTML=`<div style="display:flex;flex-direction:column;gap:10px">${note('ok','<b>'+esc(rec.symbol)+' is live on '+esc(n.name)+'.</b> The full supply is in your wallet.')}
   <div class="links">${extLink(n.exp+'/token/'+addr,'View on explorer')}<button class="btn sm" id="wa">Add to wallet</button><button class="btn sm" id="cpa">${ICON.copy} Copy address</button></div>
   <div class="note info" id="vstat">${ICON.info}<div>${canAutoVerify()?'Verifying the source code on the explorer…':'Open the hosted site to verify automatically, or use <b>Download verification file</b> in My tokens.'}</div></div>
   <div class="links"><a class="btn primary" href="#liquidity" id="gl">Add liquidity</a><a class="btn" href="#tokens" id="gt">Manage token</a><button class="btn" id="gc">Close</button></div></div>`;
  $('#wa').onclick=()=>watch(rec);$('#cpa').onclick=()=>copy(addr);
  $('#gl').onclick=()=>{liqSel=key(rec);closeModal()};$('#gt').onclick=()=>{selected=key(rec);closeModal()};
  $('#gc').onclick=()=>{closeModal();render()};
  if(canAutoVerify()){const vs=d=>{const el=$('#vstat div');if(el)el.innerHTML=d};
   autoVerify(rec,s=>vs(esc(s))).then(p=>{markVerified(rec,p);window.ohTrack&&ohTrack('token_verified',{chain_id:rec.chain,provider:p});const el=$('#vstat');if(el){el.className='note ok';el.innerHTML=ICON.ok+'<div><b>Source verified</b> '+(p==='sourcify'?'on Sourcify':'on '+esc(n.name)+' explorer')+'.</div>'}})
   .catch(e=>vs('Automatic verification didn\'t finish: '+esc(errMsg(e))+' You can retry from <b>My tokens</b>.'));}
 }catch(e){
  set(cur,'fail',`<span style="color:var(--bad)">${esc(errMsg(e))}</span>`);
  $('#pout').innerHTML=`<div class="links"><button class="btn" id="cl">Close</button><button class="btn primary" id="rt">Try again</button></div>`;
  $('#cl').onclick=()=>{closeModal();render()};$('#rt').onclick=()=>{closeModal();confirmDeploy()};
 }
}
async function watch(t){try{await W.eth.request({method:'wallet_watchAsset',params:{type:'ERC20',options:{address:t.addr,symbol:t.symbol,decimals:t.decimals}}});toast(t.symbol+' added to wallet')}catch(e){toast(errMsg(e),1)}}
const key=t=>t.chain+':'+t.addr;
// A contract can say anything about itself. Labels are shown only when its code is exactly the OpenHelix code.
const isStd=t=>t.std===true||(t.std===undefined&&!!t.tx);
async function codeIsStd(addr){return ethers.keccak256(await bp().getCode(addr))===RUNTIME_HASH}
function labels(t){
 if(!isStd(t))return t.std===false?'<span class="badge warn">Not OpenHelix code</span>':'<span class="badge">Not checked</span>';
 if(t.ended)return'<span class="badge ok">Minting ended</span>'+(t.burnable?' <span class="badge">Burnable</span>':'');
 return(t.mintable?'<span class="badge warn">Mintable</span> ':'')+(t.burnable?'<span class="badge">Burnable</span>':'')+(!t.mintable&&!t.burnable?'<span class="badge ok">Fixed</span>':'');
}

/* ---------------- TOKENS ---------------- */
VIEWS.tokens=()=>{
 const list=S.tokens;
 const sel=list.find(t=>key(t)===selected);
 return `
 <div class="phead"><div><h1>My tokens</h1><p>Tokens you created here, stored in this browser. Import an address to manage a token you created on another device.</p></div><button class="btn" id="imp">Import token</button></div>
 ${sel?detail(sel):''}
 <div class="card">
  ${list.length?`<div class="tw"><table><thead><tr><th>Token</th><th>Network</th><th>Contract</th><th class="r">Supply</th><th>Permissions</th></tr></thead><tbody>
   ${list.map(t=>{const n=net(t.chain);return`<tr data-k="${esc(key(t))}"><td><div class="tk"><span class="av">${esc(t.symbol.slice(0,3))}</span><span><b>${esc(t.name)}</b><small class="mono">${esc(t.symbol)}</small></span></div></td><td>${esc(n?.name||t.chain)}${n?.test?' <span class="badge">Test</span>':''}</td><td class="mono">${short(t.addr)}</td><td class="r mono">${compact(t.supply)}</td><td>${labels(t)}</td></tr>`}).join('')}
  </tbody></table></div>`:`<div class="empty"><h3>No tokens yet</h3><p>Tokens you deploy will appear here.</p><div style="margin-top:14px"><a class="btn primary" href="#create">Create a token</a></div></div>`}
 </div>`;
};
function detail(t){
 const n=net(t.chain),on=W.addr&&W.chain===t.chain;
 return `<div class="card" id="det">
  <div class="card-h"><div class="tk"><span class="av">${esc(t.symbol.slice(0,3))}</span><span><h2>${esc(t.name)} <span class="mono faint">${esc(t.symbol)}</span></h2><small class="faint">${esc(n?.name)}</small></span></div>
   <div class="links">${extLink(n.exp+'/token/'+t.addr,'Explorer')}${W.addr?`<button class="btn sm" id="dw">Add to wallet</button>`:''}<button class="btn ghost sm" id="dx" aria-label="Close details">${ICON.x}</button></div></div>
  <div class="card-b" style="padding-top:14px;padding-bottom:14px"><div class="addr"><code>${t.addr}</code><button class="btn ghost sm" id="dcp" aria-label="Copy address">${ICON.copy}</button></div></div>
  ${isStd(t)?'':`<div class="card-b" style="padding-top:0">${t.std===false?note('bad','<b>This contract was not made with the current OpenHelix code.</b> Its name, supply and settings are only what the contract says about itself. Read its source before you trust it.'):note('info','We have not checked this contract\'s code yet. Connect your wallet on its network to check it.')}</div>`}
  <div class="kv"><div><span>Total supply</span><b class="mono" id="kSup">${group(t.supply)}</b></div><div><span>Your balance</span><b class="mono" id="kBal">—</b></div><div><span>Owner</span><b class="mono" id="kOwn">${!isStd(t)||t.mintable?'…':'None'}</b></div><div><span>Created</span><b>${t.ts?new Date(t.ts).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'Imported'}</b></div></div>
  <div class="card-b" style="border-top:1px solid var(--line)">
   ${!W.addr?note('info','Connect your wallet to see live balances and manage this token.'):!on?`${note('info','Your wallet is on '+esc(net(W.chain)?.name||'another network')+'. Switch to '+esc(n.name)+' to manage this token.')}<div><button class="btn primary" id="dsw">Switch to ${esc(n.name)}</button></div>`:`<div class="actions">
    <div class="act"><h3>Transfer</h3><p>Send tokens to another address.</p><input class="inp mono" id="trTo" placeholder="0x… recipient"><div class="line"><input class="inp mono" id="trAmt" placeholder="Amount" inputmode="decimal"><button class="btn" id="trGo">Send</button></div></div>
    ${t.burnable?`<div class="act"><h3>Burn</h3><p>Permanently destroy tokens from your balance.</p><div class="line"><input class="inp mono" id="bAmt" placeholder="Amount" inputmode="decimal"><button class="btn danger" id="bGo">Burn</button></div></div>`:''}
    ${t.mintable?`<div class="act" id="ownBox"><h3>Mint</h3><p>Create new tokens. Only the owner can do this.</p><input class="inp mono" id="mTo" placeholder="0x… recipient" value="${esc(W.addr)}"><div class="line"><input class="inp mono" id="mAmt" placeholder="Amount" inputmode="decimal"><button class="btn" id="mGo">Mint</button></div></div>
    <div class="act"><h3>Ownership</h3><p>Renouncing removes the owner forever, so no one can mint again. This builds buyer trust and cannot be undone.</p><div class="line"><button class="btn danger" id="rGo">Renounce ownership</button></div></div>`:''}
   </div>`}
  </div>
  <div class="card-b" style="border-top:1px solid var(--line)">
   <h3>Verify source on ${esc(n.name)}</h3>
   <p class="muted" style="font-size:13px">On the explorer choose <b>Verify and Publish → Solidity (Standard-JSON-Input)</b>, compiler <span class="mono">v0.8.24+commit.e11b9ed9</span>, license MIT, then upload the file below. Contract name: <span class="mono">OpenHelixToken.sol:OpenHelixToken</span>.</p>
   ${t.verified?note('ok','<b>Source verified</b> '+(t.verified==='sourcify'?'on Sourcify (<a href="https://repo.sourcify.dev/'+t.chain+'/'+t.addr+'" target="_blank" rel="noopener">view</a>)':'on the explorer')+'.'):''}
   <div class="links">${canAutoVerify()?`<button class="btn primary sm" id="dav">${t.verified?'Verify again':'Verify automatically'}</button>`:''}<button class="btn sm" id="dvj">Download verification file</button>${extLink(n.exp+'/address/'+t.addr+'#code','Open explorer')}${t.owner?`<button class="btn sm" id="dca">${ICON.copy} Copy constructor args</button>`:''}</div>
  </div></div>`;
}
async function loadDetail(t){
 if(!W.addr||W.chain!==t.chain)return;
 try{const c=new ethers.Contract(t.addr,ABI,bp());
  const was=labels(t),[sup,bal,own,std]=await Promise.all([c.totalSupply(),c.balanceOf(W.addr),c.owner(),codeIsStd(t.addr)]);
  t.std=std;t.ended=std&&t.mintable&&own===ethers.ZeroAddress;
  t.supply=ethers.formatUnits(sup,t.decimals).replace(/\.0$/,'');save();if(labels(t)!==was)return render();
  $('#kSup')&&($('#kSup').textContent=fmtUnits(sup,t.decimals));$('#kBal')&&($('#kBal').textContent=fmtUnits(bal,t.decimals));
  if($('#kOwn'))$('#kOwn').textContent=own===ethers.ZeroAddress?'None (renounced)':(own===W.addr?'You':short(own));
  if(t.mintable&&own!==W.addr){['mGo','rGo'].forEach(id=>{const b=$('#'+id);if(b){b.disabled=true;b.title='Only the owner can do this'}})}
 }catch(e){toast('Could not read the token: '+errMsg(e),1)}
}
async function txAction(label,fn,t){
 try{toast('Confirm in your wallet');const tx=await fn();toast(label+' submitted');await tx.wait();toast(label+' confirmed');loadDetail(t)}catch(e){toast(errMsg(e),1)}
}
MOUNTS.tokens=()=>{
 document.querySelectorAll('tr[data-k]').forEach(r=>r.onclick=()=>{selected=r.dataset.k;render();$('#det')&&$('#det').scrollIntoView({behavior:'smooth',block:'start'})});
 $('#imp').onclick=importModal;
 const t=S.tokens.find(x=>key(x)===selected);if(!t)return;
 $('#dx').onclick=()=>{selected=null;render()};$('#dcp').onclick=()=>copy(t.addr);$('#dw')&&($('#dw').onclick=()=>watch(t));
 $('#dvj').onclick=downloadVerifyInput;
 $('#dav')&&($('#dav').onclick=async()=>{const b=$('#dav');b.disabled=true;
  try{const p=await autoVerify(t,s=>{b.textContent=s.length>34?'Verifying…':s});markVerified(t,p);toast(p==='sourcify'?'Verified on Sourcify':'Verified on the explorer');render()}
  catch(e){toast(errMsg(e),1);b.disabled=false;b.textContent='Verify automatically'}});
 $('#dca')&&($('#dca').onclick=()=>{const a=ctorArgs(t);a?copy(a):toast('Could not encode the constructor arguments for this token.',1)});
 $('#dsw')&&($('#dsw').onclick=async()=>{try{await ensureChain(t.chain);render()}catch(e){toast(errMsg(e),1)}});
 if(!W.addr||W.chain!==t.chain)return;
 const me=W.addr,c=async()=>{await checkWallet(t.chain,me);return new ethers.Contract(t.addr,ABI,await bp().getSigner(me))};
 const amt=id=>{const v=$('#'+id).value.trim();if(!/^\d+(\.\d+)?$/.test(v)||+v===0){toast('Enter an amount above zero',1);return null}try{return ethers.parseUnits(v,t.decimals)}catch(e){toast('Too many decimal places',1);return null}};
 const to=id=>{const v=$('#'+id).value.trim();if(!ethers.isAddress(v)){toast('That is not a valid address',1);return null}return ethers.getAddress(v)};
 $('#trGo').onclick=()=>{const a=to('trTo'),v=amt('trAmt');if(a&&v!=null)txAction('Transfer',async()=>(await c()).transfer(a,v),t)};
 $('#bGo')&&($('#bGo').onclick=()=>{const v=amt('bAmt');if(v!=null)txAction('Burn',async()=>(await c()).burn(v),t)});
 $('#mGo')&&($('#mGo').onclick=()=>{const a=to('mTo'),v=amt('mAmt');if(a&&v!=null)txAction('Mint',async()=>(await c()).mint(a,v),t)});
 $('#rGo')&&($('#rGo').onclick=()=>modal('Renounce ownership?',`${note('warn','<b>This cannot be undone.</b> No one, including you, will ever be able to mint '+esc(t.symbol)+' again.')}<label class="opt"><input type="checkbox" id="rAck"><div><span>I understand and want to renounce ownership.</span></div></label><button class="btn primary lg" id="rOk" disabled>Renounce in wallet</button>`,()=>{
  $('#rAck').onchange=e=>$('#rOk').disabled=!e.target.checked;
  $('#rOk').onclick=()=>{closeModal();txAction('Renounce',async()=>(await c()).renounceOwnership(),t)};
 }));
 loadDetail(t);
};
function importModal(){
 if(!W.addr){connect();return}
 const n=net(W.chain);
 modal('Import token',`${n?note('info','Reads the contract on <b>'+esc(n.name)+'</b>, the network your wallet is on.'):note('warn','Switch your wallet to a supported network first.')}<div class="field"><label for="iAddr">Token contract address</label><input class="inp mono" id="iAddr" placeholder="0x…"></div><button class="btn primary lg" id="iGo" ${n?'':'disabled'}>Import</button>`,()=>{
  $('#iGo').onclick=async()=>{
   const a=$('#iAddr').value.trim();if(!ethers.isAddress(a))return toast('That is not a valid address',1);
   const addr=ethers.getAddress(a);
   try{const c=new ethers.Contract(addr,ABI,bp());
    const [name,symbol,dec,sup,mintable,burnable,std]=await Promise.all([c.name(),c.symbol(),c.decimals(),c.totalSupply(),c.mintable(),c.burnable(),codeIsStd(addr)]);
    const rec={addr,chain:W.chain,name,symbol,decimals:Number(dec),supply:ethers.formatUnits(sup,dec).replace(/\.0$/,''),mintable,burnable,ts:0,std};
    S.tokens=S.tokens.filter(t=>key(t)!==key(rec));S.tokens.unshift(rec);save();selected=key(rec);closeModal();render();std?toast(symbol+' imported'):toast('Imported, but this is not OpenHelix code. Read its source first.',1);
   }catch(e){toast('No OpenHelix token found at that address on '+n.name+'.',1)}
  };
 });
}

/* ---------------- LIQUIDITY ---------------- */
let calc={tok:'',nat:''};
VIEWS.liquidity=()=>{
 const list=S.tokens.filter(x=>net(x.chain));
 const t=list.find(x=>key(x)===liqSel)||list[0];if(t)liqSel=key(t);
 const n=t&&net(t.chain);
 let price='—',mcap='—',pct='';
 if(t&&+calc.tok>0&&+calc.nat>0){const p=+calc.nat/+calc.tok;price=String(Number(p.toPrecision(4)))+' '+n.sym;mcap=compact(String(p*Number(t.supply)))+' '+n.sym;pct=(+calc.tok/Number(t.supply)*100).toFixed(2)+'% of supply'}
 return `
 <div class="phead"><div><h1>Liquidity</h1><p>Make your token tradable by pairing it with ${n?esc(n.sym):'the native coin'} on a decentralized exchange, then lock the LP tokens so buyers can see the liquidity can't be pulled.</p></div></div>
 ${!list.length?`<div class="card"><div class="empty"><h3>Create a token first</h3><p>Liquidity setup needs a token you've deployed.</p><div style="margin-top:14px"><a class="btn primary" href="#create">Create a token</a></div></div></div>`:`
 <div class="split">
  <div class="card">
   <div class="card-h"><h2>Launch checklist</h2><select class="inp" id="lSel" style="width:auto;max-width:100%">${list.map(x=>`<option value="${esc(key(x))}" ${key(x)===liqSel?'selected':''}>${esc(x.symbol)} · ${esc(net(x.chain)?.name)}</option>`).join('')}</select></div>
   <div class="steps">
    <div class="step"><span class="n">1</span><div><h3>Create the pool on ${esc(n.dex)}</h3><p>Opens ${esc(n.dex)} with ${esc(t.symbol)} and ${esc(n.sym)} selected. The ratio you deposit sets the starting price. If the token isn't pre-filled, paste the contract address.</p><div class="links">${extLink(n.dexUrl(t.addr),'Open '+n.dex,'btn primary sm')}<button class="btn sm" id="lcp">${ICON.copy} Copy contract</button></div></div></div>
    <div class="step"><span class="n">2</span><div><h3>Lock the LP tokens</h3><p>${esc(n.dex)} gives you LP tokens for your deposit. Lock them with an established locker for at least 90 days. Token scanners check this first.</p><div class="links">${LOCKERS.map(l=>extLink(l[1],l[0])).join('')}</div></div></div>
    <div class="step"><span class="n">3</span><div><h3>${t.mintable?'Renounce ownership':'Verify the source'}</h3><p>${t.mintable?'A token the creator can still mint looks risky to buyers. Renounce once you no longer need to mint.':'Publish the contract source on the explorer so anyone can read it. See Help for the one-time steps.'}</p><div class="links">${t.mintable?`<a class="btn sm" href="#tokens" id="lman">Manage ${esc(t.symbol)}</a>`:`<a class="btn sm" href="#tokens" id="lver">Verify ${esc(t.symbol)}</a>`}${extLink(n.exp+'/token/'+t.addr,'Explorer')}</div></div></div>
   </div>
  </div>
  <div class="sticky"><div class="card sum"><div class="card-h"><h2>Starting price</h2></div><div class="card-b">
   <div class="field"><label for="cTok">${esc(t.symbol)} to deposit</label><input class="inp mono" id="cTok" inputmode="decimal" placeholder="e.g. 500000000" value="${esc(calc.tok)}"><span class="hint">${pct||'&nbsp;'}</span></div>
   <div class="field"><label for="cNat">${esc(n.sym)} to deposit</label><input class="inp mono" id="cNat" inputmode="decimal" placeholder="e.g. 5" value="${esc(calc.nat)}"></div>
   <dl><dt>Price per token</dt><dd class="mono">${price}</dd><dt>Fully diluted value</dt><dd class="mono">${mcap}</dd></dl>
   ${note('info','OpenHelix doesn\'t hold your funds. Pools and locks are created on third-party platforms under their own terms.')}
  </div></div></div>
 </div>`}`;
};
MOUNTS.liquidity=()=>{
 const s=$('#lSel');if(!s)return;
 s.onchange=()=>{liqSel=s.value;render()};
 const t=S.tokens.find(x=>key(x)===liqSel);
 if(!t)return;
 $('#lcp').onclick=()=>copy(t.addr);$('#lman')&&($('#lman').onclick=()=>{selected=liqSel});$('#lver')&&($('#lver').onclick=()=>{selected=liqSel});
 const bind=(id,k)=>$('#'+id).addEventListener('input',e=>{calc[k]=e.target.value.replace(/[^\d.]/g,'');refreshCreate(id)});
 bind('cTok','tok');bind('cNat','nat');
};

/* ---------------- ROADMAP ---------------- */
const ROADMAP=[
 ['now','Live now','ok',[
  ['Token creation on 7 mainnets','BNB Chain, Ethereum, Base, Arbitrum, Optimism, Polygon and Avalanche, plus three free testnets.'],
  ['Token management','Transfer, burn, mint and renounce ownership from My tokens.'],
  ['Guided liquidity','Price calculator, one-click handoff to PancakeSwap or Uniswap, and links to established LP lockers.'],
  ['Open contract source','One reviewed contract for every token, built on OpenZeppelin 5.0.']]],
 ['next','In progress','acc',[
  ['Solana tokens','SPL token creation with Phantom and Solflare, including name and logo metadata.'],
  ['Automatic verification','Contract source published on the explorer right after each deploy.'],
  ['Token logos','Upload a logo once and get the files explorers and wallets ask for.'],
  ['Independent audit','External security review of the token contract.']]],
 ['later','Planned','',[
  ['Built-in LP locking','Lock liquidity inside OpenHelix. Ships to mainnet only after its own audit.'],
  ['Vesting and team locks','Scheduled on-chain release for team and investor allocations, after audit.'],
  ['Token sales','Private and public sales with on-chain contributions, after audit and legal review.'],
  ['Launch toolkit','A shareable token page, whitepaper template and social launch kit.'],
  ['Token analytics','Holders, transfers and liquidity health for every token you launch.']]]
];
VIEWS.roadmap=()=>`
 <div class="phead"><div><h1>Roadmap</h1><p>What works today and what comes next. Anything that holds other people's funds ships to mainnet only after an independent audit.</p></div></div>
 <div class="rm">${ROADMAP.map(c=>`<div class="card rm-col ${c[0]}"><div class="card-h"><h2>${c[1]}</h2><span class="badge ${c[2]}">${c[3].length} items</span></div><ul>${c[3].map(i=>`<li><i></i><div><b>${esc(i[0])}</b><span>${esc(i[1])}</span></div></li>`).join('')}</ul></div>`).join('')}</div>
 <p class="faint" style="font-size:13px">Follow progress on <a href="https://x.com/Openhelixx" target="_blank" rel="noopener">X</a> and <a href="https://t.me/openhelix" target="_blank" rel="noopener">Telegram</a>.</p>`;

/* ---------------- HELP ---------------- */
VIEWS.help=()=>`
 <div class="phead"><div><h1>Help</h1><p>How OpenHelix works, what it costs, and what you're deploying.</p></div></div>
 <div class="card">
  <details open><summary>What does it cost?</summary><div class="a"><p>OpenHelix charges nothing. You pay the network fee to deploy, which goes to the blockchain. The deploy uses about 800,000 gas. On BNB Chain, Base, Arbitrum, Optimism and Polygon that is usually well under a dollar or a few dollars. On Ethereum mainnet it can be much more, depending on network traffic. The exact fee is shown before you confirm.</p></div></details>
  <details><summary>Does OpenHelix hold my funds or keys?</summary><div class="a"><p>No. Every action is signed in your own wallet. The token supply goes straight to your address, and OpenHelix has no admin rights over your contract.</p></div></details>
  <details><summary>Should I enable minting?</summary><div class="a"><p>Only if you have a specific reason, such as staged emissions. A mintable token has an owner who can create more supply, and most buyers and token scanners flag that as a risk. If you enable it, you can renounce ownership later from My tokens, which disables minting forever.</p></div></details>
  <details><summary>How do I verify the contract on the explorer?</summary><div class="a">
   <p>Verification publishes the source so anyone can read it. Because every OpenHelix token runs identical code, explorers like BscScan and Etherscan often match new tokens automatically once one token on that chain is verified.</p>
   <p>To verify manually: open your token on the explorer, choose <b>Contract → Verify and Publish</b>, and pick <b>Solidity (Standard-JSON-Input)</b> with compiler <span class="mono">v0.8.24+commit.e11b9ed9</span> and the MIT license. Upload the OpenHelix standard JSON input file below. The explorer usually reads the constructor arguments from the deployment; if it asks, copy them from the token's page in <a href="#tokens">My tokens</a>.</p>
   <div class="links"><button class="btn sm" id="hvj">Download verification file</button></div></div></details>
  <details><summary>Is Solana supported?</summary><div class="a"><p>Not yet. Solana tokens use a different standard (SPL) and wallet (Phantom). Solana support is in progress; see the <a href="#roadmap">Roadmap</a>. Today OpenHelix supports BNB Chain, Ethereum, Base, Arbitrum, Optimism, Polygon and Avalanche, plus three testnets.</p></div></details>
  <details><summary>The wallet button says no wallet was found</summary><div class="a"><p>Install a browser wallet such as MetaMask or Rabby and reload. On a phone, open the OpenHelix site in your wallet app's built-in browser. Wallets can't connect to pages shown inside preview frames, so use the hosted site.</p></div></details>
  <details><summary>Is this legal or financial advice?</summary><div class="a"><p>No. Launching a token and raising funds can carry legal and tax obligations that depend on your country. Speak with a qualified lawyer and accountant before involving other people's money.</p></div></details>
  <details><summary>Contract source code</summary><div class="a"><p>Every token is this contract, built on OpenZeppelin Contracts 5.0.2 and compiled with Solidity 0.8.24 (optimizer on, 200 runs, EVM paris).</p><pre>${esc(SOURCE)}</pre></div></details>
 </div>`;

MOUNTS.help=()=>{$('#hvj')&&($('#hvj').onclick=downloadVerifyInput)};

/* ---------------- boot ---------------- */
(function(){const b=$('#menuBtn'),m=$('#mobileMenu');b.onclick=()=>{m.hidden=!m.hidden;b.setAttribute('aria-expanded',String(!m.hidden))};m.querySelectorAll('a').forEach(a=>a.onclick=()=>{m.hidden=true})})();
(async()=>{
 render();
 if(typeof ethers==='undefined'){$('#page').innerHTML='<div class="page">'+note('bad','The wallet library failed to load. Check your connection and reload.')+'</div>';return}
 // silently restore a previous connection
 setTimeout(async()=>{
  let last=null;try{last=localStorage.getItem('ohx-wallet')}catch(e){}
  if(!last||W.addr)return; // only restore after an explicit connect; respects Disconnect
  const p=providers.find(x=>x.info&&(x.info.rdns===last||x.info.uuid===last))||providers[0]||(window.ethereum?{info:{name:'Browser wallet',uuid:'legacy'},provider:window.ethereum}:null);
  if(!p)return;
  try{const a=await p.provider.request({method:'eth_accounts'});if(a&&a[0]){W.eth=p.provider;W.info=p.info;W.addr=ethers.getAddress(a[0]);W.chain=parseInt(await W.eth.request({method:'eth_chainId'}),16);bindEvents(W.eth);render()}}catch(e){}
 },300);
})();
})();
